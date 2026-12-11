e.d(c, { default: () => i });
var s = e(477900),
    d = e(676279),
    a = e(831318),
    n = e(146587);
let i = function (t) {
    let { handleLearnMore: c, ...e } = t,
        i = (0, d.TM)()
            ? "https://cdn.discordapp.com/assets/content/e9f3bfe2ad22ab1d7d5b5fb99c6c4af10b09eba8465b7afab2edc902fdf5feb5.mov"
            : "https://cdn.discordapp.com/assets/content/92bd776fc004d4445d41b22f81ac70136b015e10345cfce32767c0c59245eca0.webm";
    return (0, s.jsx)(a.A, {
        title: n.intl.string(n.t.ewxv3J),
        subtitle: n.intl.string(n.t.qlsCDB),
        graphic: { type: "video", src: i, loop: !0, loopAt: 5 },
        secondaryCTA: n.intl.string(n.t.ZnqyZ2),
        onSecondaryClick: c,
        ...e,
    });
};
