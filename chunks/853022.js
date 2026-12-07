let l = "discord7937464",
    n = "www.xbox.com";
s.d(
    t,
    {},
    {
        b9: function (e) {
            let t = encodeURIComponent(e);
            return `msxbox://game/?productid=${t}&ocid=${l}`;
        },
        bH: n,
        jA: function (e) {
            let t = encodeURIComponent(e);
            return `https://${n}/games/store/title/${t}?ocid=${l}`;
        },
    },
);
