var i = n(155718),
    r = n(403362);
n.d(
    t,
    {},
    {
        H: function (e) {
            switch (e.type) {
                case i.I5.ACTION_ROW:
                    return e.components;
                case i.I5.SECTION:
                    return null != e.accessory ? [...e.components, e.accessory] : e.components;
                case i.I5.CONTAINER:
                    return e.components;
                case i.I5.LABEL:
                    return [e.component];
                case i.I5.COLLAPSIBLE:
                    return e.items.flatMap((e) => e.components);
                case i.I5.OVERFLOW_MENU:
                    return e.groups.flatMap((e) => e.components);
                case i.I5.SECTION_V2: {
                    let [t, n] =
                        "leadingAccessory" in e
                            ? [e.leadingAccessory, e.trailingAccessory]
                            : [e.leading_accessory, e.trailing_accessory];
                    return [t, ...e.components, n].filter(r.Vq);
                }
                default:
                    return (e.type, []);
            }
        },
    },
);
