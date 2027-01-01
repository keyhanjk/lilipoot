import WebView from 'react-native-webview';

<WebView
  source={{ uri: 'file:///android_asset/games/index.html' }}
  originWhitelist={['*']}
  allowFileAccess={true}
  allowFileAccessFromFileURLs={true}
  allowUniversalAccessFromFileURLs={true}
  androidWebViewSettings={{
    domStorageEnabled: true,
    allowFileAccess: true,
    allowContentAccess: true,
  }}
/>;
