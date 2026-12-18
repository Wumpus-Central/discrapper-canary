var i = n(417692);
let r = { 1: "status_1xx", 2: "status_2xx", 3: "status_3xx" };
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
        M: function (e) {
            if (null == e || "object" != typeof e) return "non_object";
            if ("status" in e && "number" == typeof e.status && Number.isInteger(e.status)) {
                var t;
                return 0 === (t = e.status) ? "status_0" : (r[Math.floor(t / 100)] ?? "status_other");
            }
            return "code" in e && "string" == typeof e.code
                ? "error_code"
                : e instanceof TypeError
                  ? "type_error"
                  : e instanceof Error
                    ? "error"
                    : "no_status";
        },
    },
);
