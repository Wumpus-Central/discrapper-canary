var t = n(582128);
n.d(
    s,
    {},
    {
        A: function (e) {
            let [s, n] = t.useState(!1);
            return {
                isFocused: s,
                handleFocus: t.useCallback(
                    (s) => {
                        (e(s), n(!0));
                    },
                    [e, n],
                ),
                handleBlur: function () {
                    n(!1);
                },
            };
        },
    },
);
