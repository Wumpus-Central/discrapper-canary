n.d(t, { $: () => u, p: () => c });
var l = n(192308),
    i = n(486020),
    s = n(339143),
    r = n(80569),
    o = n(157559),
    a = n(146587);
function c() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    if (!(0, s.W)()) {
        ((0, l.Oo)(r.y), e.onClose?.());
        return;
    }
    !(function (e) {
        let { onConfirm: t } = e;
        o.A.show({
            title: a.intl.string(a.t.rWQr9U),
            body: a.intl.string(a.t["7Aa3S7"]),
            confirmText: a.intl.string(a.t["/k52hw"]),
            confirmVariant: "critical-primary",
            cancelText: a.intl.string(a.t["4nkxA+"]),
            onConfirm: t,
            onCancel: () => {
                o.A.close();
            },
        });
    })({
        onConfirm: () => {
            ((0, l.Oo)(r.y), e.onClose?.());
        },
    });
}
async function u(e) {
    let t = i.Ay.getEmojiURL({ id: e.id, animated: e.animated, size: 128, forcePNG: !0 }),
        n = await fetch(t),
        l = await n.blob(),
        s = l.type;
    (null == s || "application/octet-stream" === s) &&
        (s = t.includes(".gif")
            ? "image/gif"
            : t.includes(".webp")
              ? "image/webp"
              : e.animated
                ? "image/gif"
                : "image/png");
    let r = new File([l], `${e.name}.${s.split("/")[1]}`, { type: s });
    return {
        data: await new Promise((e, t) => {
            let n = new FileReader();
            ((n.onloadend = () => e(n.result)), (n.onerror = t), n.readAsDataURL(l));
        }),
        file: r,
        image: null,
    };
}
