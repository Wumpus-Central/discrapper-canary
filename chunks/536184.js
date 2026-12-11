var i = n(76788);
let r = "" !== new Audio().canPlayType("audio/ogg; codecs=opus");
n.d(
    t,
    {},
    {
        A: async function (e) {
            return r || "audio/ogg" !== (await fetch(e, { method: "HEAD" })).headers.get("Content-Type")
                ? Audio
                : i.A.OGVPlayer;
        },
    },
);
