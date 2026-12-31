var l = t(127258),
    i = t(155718);
t.d(
    n,
    {},
    {
        V: function (e) {
            return (
                e.interactionMetadata?.type === l.G.APPLICATION_COMMAND &&
                e.interactionMetadata?.command_type === i.kc.PRIMARY_ENTRY_POINT
            );
        },
        _: function (e) {
            return null != e.interactionMetadata;
        },
    },
);
