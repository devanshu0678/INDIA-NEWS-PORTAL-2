/**
 * Utility functions for HTML Source Analysis & URL Intelligence
 */

export function extractDomain(urlStr) {
  if (!urlStr) return "Unknown";
  try {
    let cleanUrl = urlStr.trim();
    if (cleanUrl.startsWith("//")) {
      cleanUrl = "https:" + cleanUrl;
    } else if (!cleanUrl.startsWith("http://") && !cleanUrl.startsWith("https://")) {
      cleanUrl = "https://" + cleanUrl;
    }
    const parsed = new URL(cleanUrl);
    return parsed.hostname;
  } catch (e) {
    // Fallback extraction
    const match = urlStr.match(/\/\/(?:www\.)?([^\/\s]+)/);
    return match ? match[1] : "Custom Domain";
  }
}

export function detectCategory(urlStr) {
  const lower = urlStr.toLowerCase();
  if (lower.includes("doubleclick") || lower.includes("adservice") || lower.includes("googlesyndication")) {
    return "Ad Network";
  }
  if (lower.includes("izooto") || lower.includes("onesignal") || lower.includes("push")) {
    return "Push Notifications";
  }
  if (lower.includes("fonts.gstatic") || lower.includes("use.typekit") || lower.includes("font")) {
    return "Font CDN";
  }
  if (lower.includes("analytics") || lower.includes("fbevents") || lower.includes("gtm")) {
    return "Analytics";
  }
  if (lower.includes(".css")) {
    return "CSS Stylesheet";
  }
  if (lower.includes(".js")) {
    return "JS Script";
  }
  if (lower.includes(".png") || lower.includes(".jpg") || lower.includes(".svg") || lower.includes(".ico") || lower.includes(".webp")) {
    return "Media CDN";
  }
  return "Static Asset";
}

export function detectType(urlStr) {
  const lower = urlStr.toLowerCase();
  if (lower.includes(".css")) return "Stylesheet";
  if (lower.includes(".woff") || lower.includes(".ttf") || lower.includes("fonts.gstatic")) return "Font";
  if (lower.includes("doubleclick") || lower.includes("ads")) return "Script / Ad";
  if (lower.includes(".js") || lower.includes("analytics") || lower.includes("fbevents") || lower.includes("izooto")) return "Script";
  if (lower.includes(".png") || lower.includes(".jpg") || lower.includes(".svg") || lower.includes(".ico")) return "Image / Icon";
  return "Static Asset";
}

export function detectProtocol(urlStr) {
  if (urlStr.startsWith("//")) return "Protocol-Relative";
  if (urlStr.startsWith("https://")) return "HTTPS";
  if (urlStr.startsWith("http://")) return "HTTP (Unsecure)";
  return "Relative Path";
}

export function detectHint(urlStr) {
  const lower = urlStr.toLowerCase();
  if (lower.includes("preload")) return "preload";
  if (lower.includes("preconnect")) return "preconnect";
  if (lower.includes("dns-prefetch")) return "dns-prefetch";
  if (lower.includes(".css")) return "stylesheet";
  if (lower.includes("icon") || lower.includes("favicon")) return "icon";
  if (lower.includes(".js")) return "script";
  return "resource";
}

export function parseHTMLSourceToUrls(htmlContent) {
  if (!htmlContent) return [];
  const results = [];
  
  // Extract link hrefs
  const linkRegex = /<link\s+[^>]*href=["']([^"']+)["'][^>]*>/gi;
  let match;
  while ((match = linkRegex.exec(htmlContent)) !== null) {
    results.push(match[1]);
  }
  
  // Extract script srcs
  const scriptRegex = /<script\s+[^>]*src=["']([^"']+)["'][^>]*>/gi;
  while ((match = scriptRegex.exec(htmlContent)) !== null) {
    results.push(match[1]);
  }

  // Extract img srcs
  const imgRegex = /<img\s+[^>]*src=["']([^"']+)["'][^>]*>/gi;
  while ((match = imgRegex.exec(htmlContent)) !== null) {
    results.push(match[1]);
  }

  // Raw URL line by line fallback if user pasted raw list
  if (results.length === 0) {
    const lines = htmlContent.split("\n");
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("//")) {
        results.push(trimmed);
      }
    }
  }

  return results.map((url, index) => ({
    id: Date.now() + index,
    url: url,
    domain: extractDomain(url),
    category: detectCategory(url),
    type: detectType(url),
    protocol: detectProtocol(url),
    hint: detectHint(url),
    security: url.startsWith("//") ? "Protocol-Relative" : (url.startsWith("https://") ? "Secure HTTPS" : "Unsecure"),
    sizeEst: "~15 KB",
    status: "Active",
    notes: `Extracted from live HTML source line ${index + 1}`
  }));
}
