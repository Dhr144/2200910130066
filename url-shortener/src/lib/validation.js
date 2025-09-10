export function validateUrl(url) {
    try {
      const urlObj = new URL(url);
      return urlObj.protocol === "http:" || urlObj.protocol === "https:";
    } catch {
      return false;
    }
  }
  
  export function validateValidity(validity) {
    const num = parseInt(validity, 10);
    return !isNaN(num) && num > 0;
  }
  
  export function validateShortcode(shortcode) {
    // Alphanumeric characters only, reasonable length
    const regex = /^[a-zA-Z0-9]+$/;
    return regex.test(shortcode) && shortcode.length >= 3 && shortcode.length <= 20;
  }