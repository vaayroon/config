// Send only the local API ports to the intercepting proxy; everything else goes direct.
function FindProxyForURL(url, host) {
  if (/^https?:\/\/(localhost|127\.0\.0\.1|\[::1\]):(7012|5012)(\/|$)/i.test(url)) {
    return "PROXY 127.0.0.1:8899";
  }
  return "DIRECT";
}
