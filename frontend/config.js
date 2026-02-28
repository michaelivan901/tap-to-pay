const config = {
  
  getBackendUrl: function() {
    const hostname = window.location.hostname;
    
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return 'http://localhost:8217';
    }
    
    return 'http://157.173.101.159:8217';
  }
};

const BACKEND_URL = config.getBackendUrl();
