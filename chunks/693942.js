var l,
    r = n(998218);
n(652215);
var i =
    (((l = {}).YOUTUBE = "YouTube"), (l.TIKTOK = "TikTok"), (l.TWITCH = "Twitch"), (l.SOUNDCLOUD = "SoundCloud"), l);
let s = {
    YouTube: {
        params: { autoplay: "1", auto_play: "1", pageType: "2" },
        dynamicParams: (e) => {
            let { autoMute: t } = e;
            return { mute: t ? "1" : void 0 };
        },
    },
    TikTok: { params: { utm_source: "discord.gg" } },
    SoundCloud: { params: { auto_play: "true" } },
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
n.d(
    t,
    {},
    {
        PE: "allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts",
        mt: i,
        x7: function (e, t, n) {
            let l = s[t],
                i = r.A.toURLSafe(e ?? "");
            if (null === i) return "";
            if (null == l) return i.toString();
            if (null != l.stripParams) for (let e of l.stripParams) i.searchParams.delete(e);
            if (null != l.params) for (let e in l.params) i.searchParams.set(e, l.params[e]);
            if (null != l.appendParams)
                for (let e in l.appendParams) for (let t of l.appendParams[e]) i.searchParams.append(e, t);
            if (null != l.dynamicParams) {
                let e = l.dynamicParams(n);
                for (let t in e) {
                    let n = e[t];
                    null != n && i.searchParams.set(t, n);
                }
            }
            return i.toString();
        },
    },
);
