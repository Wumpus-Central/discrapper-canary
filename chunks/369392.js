var i = n(155718);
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
                default:
                    return (e.type, []);
            }
        },
    },
);
