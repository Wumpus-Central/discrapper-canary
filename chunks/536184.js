var l = n(76788);
let s = "" !== new Audio().canPlayType("audio/ogg; codecs=opus");
n.d(
    t,
    {},
    {
        A: async function (e) {
            return s || "audio/ogg" !== (await fetch(e, { method: "HEAD" })).headers.get("Content-Type")
                ? Audio
                : l.A.OGVPlayer;
        },
    },
);
