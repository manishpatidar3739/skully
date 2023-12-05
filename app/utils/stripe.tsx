// stripe.js
import { StripeProvider } from '@stripe/stripe-react-native';

const publishableKey = 'pk_test_51NhbfcFY9OTAnCSECoo6ayMlfEyizPyKJgmu9DBIvpYh9rfac1PXOqPufRn7pYwCYAJxTFqIPTvel8d2r7XJQzPJ00wFGytHqB';
// const publishableKey = 'pk_live_51NhbfcFY9OTAnCSE5b8Q79T3kpHZfu3SQp6iLVSIqXR6AU50fTGg2sB3WjRgcm4vMoEvVv3OA84NsKxkVBGExzTL009RyTigc4';

const stripeConfig = {
  publishableKey,
};

export { stripeConfig };
