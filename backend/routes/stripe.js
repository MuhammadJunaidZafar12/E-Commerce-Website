import express from "express"
import Stripe from "stripe"
import 'dotenv/config'
import Order from "../models/order.js";

const stripe = Stripe(process.env.STRIPE_KEY);

const router = express.Router();

router.post('/create-checkout-session', async (req, res) => {

  const customer = await stripe.customers.create({
    metadata: {
      userId: req.body.userId,
      // cart: JSON.stringify(req.body.cartItems),
    } 
  })

  const line_items = req.body.cartItems.map(item => {
    return {
      // Provide the exact Price ID (for example, price_1234) of the product you want to sell
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.name,
          images: [item.image.url],
          description: item.desc,
          metadata: {
            id: item.id,
          }
        },
        unit_amount: item.price * 100,
      },
      quantity: item.cartQuantity,
    }
  })

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    shipping_address_collection: {
      allowed_countries: ['US', 'CA', 'PK'],
    },
    shipping_options: [
      {
        shipping_rate_data: {
          type: 'fixed_amount',
          fixed_amount: {
            amount: 0,
            currency: 'usd',
          },
          display_name: 'Free shipping',
          delivery_estimate: {
            minimum: {
              unit: 'business_day',
              value: 5,
            },
            maximum: {
              unit: 'business_day',
              value: 7,
            },
          },
        },
      },
      {
        shipping_rate_data: {
          type: 'fixed_amount',
          fixed_amount: {
            amount: 1500,
            currency: 'usd',
          },
          display_name: 'Next day air',
          delivery_estimate: {
            minimum: {
              unit: 'business_day',
              value: 1,
            },
            maximum: {
              unit: 'business_day',
              value: 1,
            },
          },
        },
      },
    ],
    phone_number_collection: {
      enabled: true,
    },
    customer: customer.id,
    line_items,
    mode: 'payment',
    success_url: `${process.env.CLIENT_URL}/checkout-success`,
    cancel_url: `${process.env.CLIENT_URL}/cart`,
  });

  res.send({ url: session.url });
});

// create Order
const createOrder = async (customer, data, lineItems) => {
  // const Items = JSON.parse(customer.metadata.cart);

  const newOrder = new Order({
    userId: customer.metadata.userId,
    customerId: data.customer,
    paymentIntentId: data.payment_intent,
    products: lineItems.data,
    subTotal: data.amount_subtotal,
    total: data.amount_total,
    shipping: data.customer_details,
    payment_status: data.payment_status,

  });

  try {
    const savedOrder = await newOrder.save()
    console.log("Processed Order:", savedOrder);
  } catch (err) { console.log(err.message) }
}

// Stripe Webhook  
let endpointSecret;
endpointSecret
  = 'whsec_e4cb1de81faa3a86223e76ed3f81c9ff59ca8dfb7bd3db74470ee7eb191e17b1';

router.post('/webhook', express.raw({ type: 'application/json' }), (request, response) => {
  let event = request.body;
  console.log("Webhook received:", event);
  let data;
  let eventType;

  // Only verify the event if you have an endpoint secret defined.
  // Otherwise use the basic event deserialized with JSON.parse

  if (endpointSecret) {
    // Get the signature sent by Stripe
    const signature = request.headers['stripe-signature'];
    try {
      event = stripe.webhooks.constructEvent(
        request.body,
        signature,
        endpointSecret
      );
      console.log('webhook verified');
    } catch (err) {
      console.log(`⚠️ Webhook signature verification failed.`, err.message);
      return response.sendStatus(400);
    }

    data = event.data.object;
    eventType = event.type;
  } else {
    data = request.body.data.object;
    eventType = request.body.type;
  }

  // Handle the event
  if (eventType === 'checkout.session.completed') {
    stripe.customers.retrieve(data.customer).then(
      async (customer) => {
        console.log("Customer Info:", customer);
        console.log("Payment Info:", data);
        await stripe.checkout.sessions.listLineItems(
          data.id,
          {}, // items amount but this is now empty object
          function (err, lineItems) {
            console.log("Line Items:", lineItems);
            // Fulfill any orders, e-mail receipts, etc
            // to be implemented
            createOrder(customer, data, lineItems);
          }
        );

      }).catch(err => console.log(err.message));
  }
  // switch (event.type) {
  //   case 'payment_intent.succeeded':
  //     const paymentIntent = event.data.object;
  //     console.log(`PaymentIntent for ${paymentIntent.amount} was successful!`);
  //     // Then define and call a method to handle the successful payment intent.
  //     // handlePaymentIntentSucceeded(paymentIntent);
  //     break;
  //   case 'payment_method.attached':
  //     const paymentMethod = event.data.object;
  //     // Then define and call a method to handle the successful attachment of a PaymentMethod.
  //     // handlePaymentMethodAttached(paymentMethod);
  //     break;
  //   default:
  //     // Unexpected event type
  //     console.log(`Unhandled event type ${event.type}.`);
  // }

  // Return a 200 response to acknowledge receipt of the event
  response.send().end();
});

export default router;