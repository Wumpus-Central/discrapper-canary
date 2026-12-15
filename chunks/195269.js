var u = s(582128),
    t = s(682689);
s.d(
    e,
    {},
    {
        L: function () {
            let r = u.useRef(null),
                { purchaseError: e, setPurchaseError: s } = (0, t.t4)((r) => ({
                    purchaseError: r.purchaseError,
                    setPurchaseError: r.setPurchaseError,
                }));
            return (
                u.useEffect(() => {
                    null != e && null != r.current && r.current.scrollIntoView({ behavior: "smooth" });
                }, [e]),
                { purchaseError: e, setPurchaseError: s, purchaseErrorBlockRef: r }
            );
        },
    },
);
