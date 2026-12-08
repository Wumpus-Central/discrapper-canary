var n = t(317097),
    r = t(652215);
t.d(
    l,
    {},
    {
        r: function (e, l) {
            let t = e
                .map((l, t) => {
                    let i = e.length > 1 ? (t / (e.length - 1)) * 100 : 0;
                    return `${(0, n.Hl)(l ?? r.TGz)} ${i}%`;
                })
                .join(", ");
            return `linear-gradient(${l}deg, ${t})`;
        },
    },
);
