module.exports = {
  'Google検索テスト': function(browser) {
    browser
      .url('https://www.google.com')
      .waitForElementVisible('body')
      .assert.titleContains('Google')
      .end();
  }
};
