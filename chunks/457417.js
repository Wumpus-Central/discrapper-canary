var l = n(582128),
    s = n(976245),
    a = n(196765);
let i = {
        searchText: "",
        selectedDestinations: [],
        message: {},
        messageText: "",
        channel: {},
        maxDestinations: 5,
        send: async () => {},
        sending: !1,
        canSend: () => !1,
    },
    r = (0, l.createContext)(null);
n.d(
    t,
    {},
    {
        E3: function () {
            return (0, s.y)()((e, t) => ({
                ...i,
                canSend: () => !t().sending && t().selectedDestinations.length > 0,
                updateSearchText: (t) => e({ searchText: t }),
                updateSelectShareDestinations: (t) => e({ selectedDestinations: t }),
                updateMessage: (t) => e({ message: t }),
                updateChannel: (t) => e({ channel: t }),
                updateSending: (t) => e({ sending: t }),
                updateMessageText: (t) => e({ messageText: t }),
                setSend: (t) => e({ send: t }),
            }));
        },
        KH: r,
        Vw: function () {
            return (0, a.P)((0, l.useContext)(r));
        },
        dJ: "custom-themes-share-modal",
    },
);
