var i = n(417692);
n.d(
    t,
    {},
    {
        C: function (e, t) {
            if (e instanceof i.T) return "deadline";
            if (null == e || "object" != typeof e) return "unknown";
            if ("code" in e && "ABORTED" === e.code) return null;
            if ("code" in e && "ECONNABORTED" === e.code && "timeout" in e && null != e.timeout) return "deadline";
            if ("parse" in e && !0 === e.parse) return "parse";
            if ("crossDomain" in e && !0 === e.crossDomain) return "network";
            if ("status" in e && "number" == typeof e.status && Number.isInteger(e.status)) {
                if (!t && (429 === e.status || 503 === e.status) && !("headers" in e)) return "rate_limited_local";
                if (e.status >= 400 && e.status < 500) return "http_4xx";
                if (e.status >= 500 && e.status < 600) return "http_5xx";
            }
            return "unknown";
        },
    },
);
