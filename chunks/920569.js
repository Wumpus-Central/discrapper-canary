var r = n(435558),
    a = n(242874),
    u = n(682901);
let l = new Map();
function h(e) {
    let t = l.get(e);
    return (
        null == t &&
            ((t = fetch(e).then((e) => {
                if (!e.ok) throw Error(`Gift animation fetch failed with ${e.status}`);
                return e.json();
            })).catch(() => l.delete(e)),
            l.set(e, t)),
        t
    );
}
function d(e) {
    switch (e) {
        case a.oA.IDLE:
            return n.e(276464).then(n.bind(n, 567091));
        case a.oA.LOOP:
            return n.e(315240).then(n.bind(n, 598683));
        default:
            return n.e(146600).then(n.bind(n, 128859));
    }
}
function c(e, t) {
    let l;
    switch (e) {
        case u.o2.SNOWGLOBE:
            l = () =>
                n
                    .e(866960)
                    .then(n.t.bind(n, 858195, 19))
                    .then((e) => {
                        let { default: t } = e;
                        return t;
                    });
            break;
        case u.o2.BOX:
            l = () =>
                n
                    .e(122525)
                    .then(n.t.bind(n, 989548, 19))
                    .then((e) => {
                        let { default: t } = e;
                        return t;
                    });
            break;
        case u.o2.CUP:
            l = () =>
                n
                    .e(778452)
                    .then(n.t.bind(n, 765375, 19))
                    .then((e) => {
                        let { default: t } = e;
                        return t;
                    });
            break;
        case u.o2.STANDARD_BOX:
            l = () =>
                d(t).then((e) => {
                    let { default: t } = e;
                    return h(t).then(r.cloneDeep);
                });
            break;
        case u.o2.CAKE:
            switch (t) {
                case a.oA.IDLE:
                    l = () =>
                        n
                            .e(170625)
                            .then(n.t.bind(n, 254424, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                case a.oA.LOOP:
                    l = () =>
                        n
                            .e(233449)
                            .then(n.t.bind(n, 690576, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                default:
                    l = () =>
                        n
                            .e(371305)
                            .then(n.t.bind(n, 629456, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
            }
            break;
        case u.o2.CHEST:
            switch (t) {
                case a.oA.IDLE:
                    l = () =>
                        n
                            .e(828115)
                            .then(n.t.bind(n, 755678, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                case a.oA.LOOP:
                    l = () =>
                        n
                            .e(408891)
                            .then(n.t.bind(n, 778422, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                default:
                    l = () =>
                        n
                            .e(346791)
                            .then(n.t.bind(n, 690842, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
            }
            break;
        case u.o2.COFFEE:
            switch (t) {
                case a.oA.IDLE:
                    l = () =>
                        n
                            .e(702897)
                            .then(n.t.bind(n, 976584, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                case a.oA.LOOP:
                    l = () =>
                        n
                            .e(252793)
                            .then(n.t.bind(n, 858464, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                default:
                    l = () =>
                        n
                            .e(958009)
                            .then(n.t.bind(n, 433504, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
            }
            break;
        case u.o2.SEASONAL_STANDARD_BOX:
            switch (t) {
                case a.oA.IDLE:
                    l = () =>
                        n
                            .e(812250)
                            .then(n.t.bind(n, 553998, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                case a.oA.LOOP:
                    l = () =>
                        n
                            .e(58526)
                            .then(n.t.bind(n, 138157, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                default:
                    l = () =>
                        n
                            .e(719534)
                            .then(n.t.bind(n, 87037, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
            }
            break;
        case u.o2.SEASONAL_CAKE:
            switch (t) {
                case a.oA.IDLE:
                    l = () =>
                        n
                            .e(730800)
                            .then(n.t.bind(n, 683891, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                case a.oA.LOOP:
                    l = () =>
                        n
                            .e(852436)
                            .then(n.t.bind(n, 268268, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                default:
                    l = () =>
                        n
                            .e(964376)
                            .then(n.t.bind(n, 37259, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
            }
            break;
        case u.o2.SEASONAL_CHEST:
            switch (t) {
                case a.oA.IDLE:
                    l = () =>
                        n
                            .e(437690)
                            .then(n.t.bind(n, 733057, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                case a.oA.LOOP:
                    l = () =>
                        n
                            .e(582078)
                            .then(n.t.bind(n, 553101, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                default:
                    l = () =>
                        n
                            .e(403086)
                            .then(n.t.bind(n, 118301, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
            }
            break;
        case u.o2.SEASONAL_COFFEE:
            switch (t) {
                case a.oA.IDLE:
                    l = () =>
                        n
                            .e(264400)
                            .then(n.t.bind(n, 94995, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                case a.oA.LOOP:
                    l = () =>
                        n
                            .e(239476)
                            .then(n.t.bind(n, 367327, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                default:
                    l = () =>
                        n
                            .e(751992)
                            .then(n.t.bind(n, 558251, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
            }
            break;
        case u.o2.NITROWEEN_STANDARD:
            switch (t) {
                case a.oA.IDLE:
                    l = () =>
                        n
                            .e(699166)
                            .then(n.t.bind(n, 334829, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                case a.oA.LOOP:
                    l = () =>
                        n
                            .e(699166)
                            .then(n.t.bind(n, 334829, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
                    break;
                default:
                    l = () =>
                        n
                            .e(969842)
                            .then(n.t.bind(n, 809865, 19))
                            .then((e) => {
                                let { default: t } = e;
                                return t;
                            });
            }
            break;
        default:
            l = () => Promise.resolve("Error: Invalid giftStyle");
    }
    return l;
}
n.d(
    t,
    {},
    {
        w: function (e, t) {
            for (let n of t)
                (e === u.o2.STANDARD_BOX
                    ? d(n).then((e) => {
                          let { default: t } = e;
                          return h(t);
                      })
                    : c(e, n)()
                ).catch(() => {});
        },
        z: c,
    },
);
