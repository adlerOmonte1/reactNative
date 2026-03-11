/**
 * @format
 */
import 'react-native-gesture-handler'; // sirve para indicar que el movil va a tener una navegacion, tendra unos "gestos" error RNGestureHandleModule
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
