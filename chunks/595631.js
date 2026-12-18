var l = n(582128);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = l.useRef(e);
            l.useEffect(() => {
                (n.current && !e && document.activeElement === document.body && t(), (n.current = e));
            }, [e, t]);
        },
    },
);
