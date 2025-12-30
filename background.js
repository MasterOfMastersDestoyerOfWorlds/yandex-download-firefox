'use strict';

let siteUrl = '';

browser.tabs.query({ active: true, currentWindow: true })
  .then(([tab]) => {
    if (tab && tab.url) {
      siteUrl = tab.url;
    }
  })
browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.url) {
      console.log("Tab URL changed to:", changeInfo.url);
      
      // You can update your siteUrl or perform other actions
      siteUrl = changeInfo.url;
    }
  });
async function registerScript(message) {
  
let folderName = siteUrl.match(/text=([\w%\d]*)/)[1];
folderName = folderName.replaceAll('%20','-')
console.log(folderName);
  let url = message.url;
    console.log(url);
    browser.downloads.download({url: url, filename: `${folderName}/${folderName}`});
    console.log(siteUrl);
}

browser.runtime.onMessage.addListener(registerScript);