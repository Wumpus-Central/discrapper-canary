var n,
    r = l(998218);
l(652215);
var i = (((n = {}).YOUTUBE = "YouTube"), (n.TIKTOK = "TikTok"), (n.TWITCH = "Twitch"), n);
let s = {
    YouTube: {
        params: { autoplay: "1", auto_play: "1", pageType: "2" },
        dynamicParams: (e) => {
            let { autoMute: t } = e;
            return { mute: t ? "1" : void 0 };
        },
    },
    TikTok: { params: { utm_source: "discord.gg" } },
    Twitch: {
        stripParams: ["parent"],
        appendParams: {
            parent: [
                "discord.co",
                "discord.com",
                "discordapp.com",
                "ptb.discord.com",
                "canary.discord.com",
                "localhost",
            ],
        },
        params: { autoplay: "true" },
        dynamicParams: (e) => {
            let { autoMute: t } = e;
            return { muted: t ? "true" : void 0 };
        },
    },
};
l.d(
    t,
    {},
    {
        PE: "allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts",
        mt: i,
        x7: function (e, t, l) {
            let n = s[t],
                i = r.A.toURLSafe(e ?? "");
            if (null === i) return "";
            if (null == n) return i.toString();
            if (null != n.stripParams) for (let e of n.stripParams) i.searchParams.delete(e);
            if (null != n.params) for (let e in n.params) i.searchParams.set(e, n.params[e]);
            if (null != n.appendParams)
                for (let e in n.appendParams) for (let t of n.appendParams[e]) i.searchParams.append(e, t);
            if (null != n.dynamicParams) {
                let e = n.dynamicParams(l);
                for (let t in e) {
                    let l = e[t];
                    null != l && i.searchParams.set(t, l);
                }
            }
            return i.toString();
        },
    },
);
