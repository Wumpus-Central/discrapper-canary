var i,
    r = n(41984),
    a =
        (((i = {}).Unknown = "unknown"),
        (i.Hover = "hover"),
        (i.Click = "click"),
        (i.MouseOver = "mouseover"),
        (i.MouseOut = "mouseout"),
        (i.MouseMove = "mousemove"),
        i);
let s = new Set([
    r.AR.WAITING_FOR_POPOUT_OPEN,
    r.AR.WAITING_FOR_REACT_INITIALIZATION,
    r.AR.WAITING_FOR_PID_FOCUS,
    r.AR.WAITING_FOR_SUCCESSFUL_SHOW,
]);
n.d(
    t,
    {},
    {
        Br: function (e) {
            switch (e) {
                case "click":
                case "unknown":
                default:
                    return "click";
                case "mouseover":
                    return "mouseover";
                case "mouseout":
                    return "mouseout";
                case "mousemove":
                case "hover":
                    return "mousemove";
            }
        },
        I2: function () {
            return {
                popoutOpened: !1,
                windowHandleSentToNative: !1,
                hasUseEffectFired: !1,
                trackedPidFocused: !1,
                reactInitializationStarted: !1,
                cssLoaded: !1,
                showInactiveCalled: !1,
                allDone: !1,
                errorMessage: null,
            };
        },
        Ms: s,
        Oy: function (e) {
            return e;
        },
        VD: a,
    },
);
