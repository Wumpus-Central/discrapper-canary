(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162), n(661191));
var i,
    r =
        (((i = {})[(i.Stroke = 0)] = "Stroke"),
        (i[(i.Cursor = 1)] = "Cursor"),
        (i[(i.Ping = 2)] = "Ping"),
        (i[(i.Stamp = 3)] = "Stamp"),
        (i[(i.StampGrowing = 4)] = "StampGrowing"),
        i);
n.d(
    t,
    {},
    {
        Lr: 1e3 / 30,
        Uh: function () {
            return Array.from(crypto.getRandomValues(new Uint32Array(2)), (e) => e.toString(16).padStart(8, "0")).join(
                "",
            );
        },
        bS: r,
    },
);
