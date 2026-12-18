var i = n(582128);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = i.useRef(e);
            i.useEffect(() => {
                (n.current && !e && document.activeElement === document.body && t(), (n.current = e));
            }, [e, t]);
        },
    },
);
