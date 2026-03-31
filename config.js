const apps = {
  teams: {
    name: "MS Teams",
    url: "https://teams.cloud.microsoft/",
    // Domains that should stay inside the app (login flows, CDN, etc.)
    internalDomains: [
      "teams.cloud.microsoft",
      "teams.microsoft.com",
      "teams.live.com",
      "login.microsoftonline.com",
      "login.microsoft.com",
      "login.live.com",
      "aadcdn.msftauth.net",
      "aadcdn.msauth.net",
      "statics.teams.cdn.office.net",
    ],
  },
};

module.exports = apps;
