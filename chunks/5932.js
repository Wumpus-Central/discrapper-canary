var i = n(146587);
n.d(
    t,
    {},
    {
        M: function (e) {
            if (null == e) return null;
            switch (e.type) {
                case "embedded-activities":
                case "event":
                    return { subtitle: e.name };
                case "go-live":
                    return { subtitle: i.intl.string(i.t.Pa817q) };
            }
            return null;
        },
    },
);
