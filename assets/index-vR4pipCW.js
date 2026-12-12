(function () {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) r(o);
  new MutationObserver((o) => {
    for (const c of o)
      if (c.type === "childList")
        for (const d of c.addedNodes)
          d.tagName === "LINK" && d.rel === "modulepreload" && r(d);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(o) {
    const c = {};
    return (
      o.integrity && (c.integrity = o.integrity),
      o.referrerPolicy && (c.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (c.credentials = "include")
        : o.crossOrigin === "anonymous"
          ? (c.credentials = "omit")
          : (c.credentials = "same-origin"),
      c
    );
  }
  function r(o) {
    if (o.ep) return;
    o.ep = !0;
    const c = s(o);
    fetch(o.href, c);
  }
})();
function nb(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default")
    ? t.default
    : t;
}
var wu = { exports: {} },
  Ds = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var m0;
function ib() {
  if (m0) return Ds;
  m0 = 1;
  var t = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.fragment");
  function s(r, o, c) {
    var d = null;
    if (
      (c !== void 0 && (d = "" + c),
      o.key !== void 0 && (d = "" + o.key),
      "key" in o)
    ) {
      c = {};
      for (var m in o) m !== "key" && (c[m] = o[m]);
    } else c = o;
    return (
      (o = c.ref),
      { $$typeof: t, type: r, key: d, ref: o !== void 0 ? o : null, props: c }
    );
  }
  return ((Ds.Fragment = i), (Ds.jsx = s), (Ds.jsxs = s), Ds);
}
var p0;
function ab() {
  return (p0 || ((p0 = 1), (wu.exports = ib())), wu.exports);
}
var h = ab(),
  Su = { exports: {} },
  me = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var g0;
function sb() {
  if (g0) return me;
  g0 = 1;
  var t = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.portal"),
    s = Symbol.for("react.fragment"),
    r = Symbol.for("react.strict_mode"),
    o = Symbol.for("react.profiler"),
    c = Symbol.for("react.consumer"),
    d = Symbol.for("react.context"),
    m = Symbol.for("react.forward_ref"),
    p = Symbol.for("react.suspense"),
    g = Symbol.for("react.memo"),
    v = Symbol.for("react.lazy"),
    y = Symbol.iterator;
  function b(E) {
    return E === null || typeof E != "object"
      ? null
      : ((E = (y && E[y]) || E["@@iterator"]),
        typeof E == "function" ? E : null);
  }
  var T = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    S = Object.assign,
    C = {};
  function O(E, G, ee) {
    ((this.props = E),
      (this.context = G),
      (this.refs = C),
      (this.updater = ee || T));
  }
  ((O.prototype.isReactComponent = {}),
    (O.prototype.setState = function (E, G) {
      if (typeof E != "object" && typeof E != "function" && E != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, E, G, "setState");
    }),
    (O.prototype.forceUpdate = function (E) {
      this.updater.enqueueForceUpdate(this, E, "forceUpdate");
    }));
  function M() {}
  M.prototype = O.prototype;
  function D(E, G, ee) {
    ((this.props = E),
      (this.context = G),
      (this.refs = C),
      (this.updater = ee || T));
  }
  var R = (D.prototype = new M());
  ((R.constructor = D), S(R, O.prototype), (R.isPureReactComponent = !0));
  var U = Array.isArray,
    z = { H: null, A: null, T: null, S: null, V: null },
    F = Object.prototype.hasOwnProperty;
  function Z(E, G, ee, J, ae, we) {
    return (
      (ee = we.ref),
      {
        $$typeof: t,
        type: E,
        key: G,
        ref: ee !== void 0 ? ee : null,
        props: we,
      }
    );
  }
  function H(E, G) {
    return Z(E.type, G, void 0, void 0, void 0, E.props);
  }
  function I(E) {
    return typeof E == "object" && E !== null && E.$$typeof === t;
  }
  function Q(E) {
    var G = { "=": "=0", ":": "=2" };
    return (
      "$" +
      E.replace(/[=:]/g, function (ee) {
        return G[ee];
      })
    );
  }
  var $ = /\/+/g;
  function te(E, G) {
    return typeof E == "object" && E !== null && E.key != null
      ? Q("" + E.key)
      : G.toString(36);
  }
  function he() {}
  function Me(E) {
    switch (E.status) {
      case "fulfilled":
        return E.value;
      case "rejected":
        throw E.reason;
      default:
        switch (
          (typeof E.status == "string"
            ? E.then(he, he)
            : ((E.status = "pending"),
              E.then(
                function (G) {
                  E.status === "pending" &&
                    ((E.status = "fulfilled"), (E.value = G));
                },
                function (G) {
                  E.status === "pending" &&
                    ((E.status = "rejected"), (E.reason = G));
                },
              )),
          E.status)
        ) {
          case "fulfilled":
            return E.value;
          case "rejected":
            throw E.reason;
        }
    }
    throw E;
  }
  function xe(E, G, ee, J, ae) {
    var we = typeof E;
    (we === "undefined" || we === "boolean") && (E = null);
    var fe = !1;
    if (E === null) fe = !0;
    else
      switch (we) {
        case "bigint":
        case "string":
        case "number":
          fe = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case t:
            case i:
              fe = !0;
              break;
            case v:
              return ((fe = E._init), xe(fe(E._payload), G, ee, J, ae));
          }
      }
    if (fe)
      return (
        (ae = ae(E)),
        (fe = J === "" ? "." + te(E, 0) : J),
        U(ae)
          ? ((ee = ""),
            fe != null && (ee = fe.replace($, "$&/") + "/"),
            xe(ae, G, ee, "", function (Dn) {
              return Dn;
            }))
          : ae != null &&
            (I(ae) &&
              (ae = H(
                ae,
                ee +
                  (ae.key == null || (E && E.key === ae.key)
                    ? ""
                    : ("" + ae.key).replace($, "$&/") + "/") +
                  fe,
              )),
            G.push(ae)),
        1
      );
    fe = 0;
    var yt = J === "" ? "." : J + ":";
    if (U(E))
      for (var Pe = 0; Pe < E.length; Pe++)
        ((J = E[Pe]), (we = yt + te(J, Pe)), (fe += xe(J, G, ee, we, ae)));
    else if (((Pe = b(E)), typeof Pe == "function"))
      for (E = Pe.call(E), Pe = 0; !(J = E.next()).done; )
        ((J = J.value), (we = yt + te(J, Pe++)), (fe += xe(J, G, ee, we, ae)));
    else if (we === "object") {
      if (typeof E.then == "function") return xe(Me(E), G, ee, J, ae);
      throw (
        (G = String(E)),
        Error(
          "Objects are not valid as a React child (found: " +
            (G === "[object Object]"
              ? "object with keys {" + Object.keys(E).join(", ") + "}"
              : G) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return fe;
  }
  function L(E, G, ee) {
    if (E == null) return E;
    var J = [],
      ae = 0;
    return (
      xe(E, J, "", "", function (we) {
        return G.call(ee, we, ae++);
      }),
      J
    );
  }
  function K(E) {
    if (E._status === -1) {
      var G = E._result;
      ((G = G()),
        G.then(
          function (ee) {
            (E._status === 0 || E._status === -1) &&
              ((E._status = 1), (E._result = ee));
          },
          function (ee) {
            (E._status === 0 || E._status === -1) &&
              ((E._status = 2), (E._result = ee));
          },
        ),
        E._status === -1 && ((E._status = 0), (E._result = G)));
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var W =
    typeof reportError == "function"
      ? reportError
      : function (E) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var G = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof E == "object" &&
                E !== null &&
                typeof E.message == "string"
                  ? String(E.message)
                  : String(E),
              error: E,
            });
            if (!window.dispatchEvent(G)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", E);
            return;
          }
          console.error(E);
        };
  function ne() {}
  return (
    (me.Children = {
      map: L,
      forEach: function (E, G, ee) {
        L(
          E,
          function () {
            G.apply(this, arguments);
          },
          ee,
        );
      },
      count: function (E) {
        var G = 0;
        return (
          L(E, function () {
            G++;
          }),
          G
        );
      },
      toArray: function (E) {
        return (
          L(E, function (G) {
            return G;
          }) || []
        );
      },
      only: function (E) {
        if (!I(E))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return E;
      },
    }),
    (me.Component = O),
    (me.Fragment = s),
    (me.Profiler = o),
    (me.PureComponent = D),
    (me.StrictMode = r),
    (me.Suspense = p),
    (me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = z),
    (me.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (E) {
        return z.H.useMemoCache(E);
      },
    }),
    (me.cache = function (E) {
      return function () {
        return E.apply(null, arguments);
      };
    }),
    (me.cloneElement = function (E, G, ee) {
      if (E == null)
        throw Error(
          "The argument must be a React element, but you passed " + E + ".",
        );
      var J = S({}, E.props),
        ae = E.key,
        we = void 0;
      if (G != null)
        for (fe in (G.ref !== void 0 && (we = void 0),
        G.key !== void 0 && (ae = "" + G.key),
        G))
          !F.call(G, fe) ||
            fe === "key" ||
            fe === "__self" ||
            fe === "__source" ||
            (fe === "ref" && G.ref === void 0) ||
            (J[fe] = G[fe]);
      var fe = arguments.length - 2;
      if (fe === 1) J.children = ee;
      else if (1 < fe) {
        for (var yt = Array(fe), Pe = 0; Pe < fe; Pe++)
          yt[Pe] = arguments[Pe + 2];
        J.children = yt;
      }
      return Z(E.type, ae, void 0, void 0, we, J);
    }),
    (me.createContext = function (E) {
      return (
        (E = {
          $$typeof: d,
          _currentValue: E,
          _currentValue2: E,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (E.Provider = E),
        (E.Consumer = { $$typeof: c, _context: E }),
        E
      );
    }),
    (me.createElement = function (E, G, ee) {
      var J,
        ae = {},
        we = null;
      if (G != null)
        for (J in (G.key !== void 0 && (we = "" + G.key), G))
          F.call(G, J) &&
            J !== "key" &&
            J !== "__self" &&
            J !== "__source" &&
            (ae[J] = G[J]);
      var fe = arguments.length - 2;
      if (fe === 1) ae.children = ee;
      else if (1 < fe) {
        for (var yt = Array(fe), Pe = 0; Pe < fe; Pe++)
          yt[Pe] = arguments[Pe + 2];
        ae.children = yt;
      }
      if (E && E.defaultProps)
        for (J in ((fe = E.defaultProps), fe))
          ae[J] === void 0 && (ae[J] = fe[J]);
      return Z(E, we, void 0, void 0, null, ae);
    }),
    (me.createRef = function () {
      return { current: null };
    }),
    (me.forwardRef = function (E) {
      return { $$typeof: m, render: E };
    }),
    (me.isValidElement = I),
    (me.lazy = function (E) {
      return { $$typeof: v, _payload: { _status: -1, _result: E }, _init: K };
    }),
    (me.memo = function (E, G) {
      return { $$typeof: g, type: E, compare: G === void 0 ? null : G };
    }),
    (me.startTransition = function (E) {
      var G = z.T,
        ee = {};
      z.T = ee;
      try {
        var J = E(),
          ae = z.S;
        (ae !== null && ae(ee, J),
          typeof J == "object" &&
            J !== null &&
            typeof J.then == "function" &&
            J.then(ne, W));
      } catch (we) {
        W(we);
      } finally {
        z.T = G;
      }
    }),
    (me.unstable_useCacheRefresh = function () {
      return z.H.useCacheRefresh();
    }),
    (me.use = function (E) {
      return z.H.use(E);
    }),
    (me.useActionState = function (E, G, ee) {
      return z.H.useActionState(E, G, ee);
    }),
    (me.useCallback = function (E, G) {
      return z.H.useCallback(E, G);
    }),
    (me.useContext = function (E) {
      return z.H.useContext(E);
    }),
    (me.useDebugValue = function () {}),
    (me.useDeferredValue = function (E, G) {
      return z.H.useDeferredValue(E, G);
    }),
    (me.useEffect = function (E, G, ee) {
      var J = z.H;
      if (typeof ee == "function")
        throw Error(
          "useEffect CRUD overload is not enabled in this build of React.",
        );
      return J.useEffect(E, G);
    }),
    (me.useId = function () {
      return z.H.useId();
    }),
    (me.useImperativeHandle = function (E, G, ee) {
      return z.H.useImperativeHandle(E, G, ee);
    }),
    (me.useInsertionEffect = function (E, G) {
      return z.H.useInsertionEffect(E, G);
    }),
    (me.useLayoutEffect = function (E, G) {
      return z.H.useLayoutEffect(E, G);
    }),
    (me.useMemo = function (E, G) {
      return z.H.useMemo(E, G);
    }),
    (me.useOptimistic = function (E, G) {
      return z.H.useOptimistic(E, G);
    }),
    (me.useReducer = function (E, G, ee) {
      return z.H.useReducer(E, G, ee);
    }),
    (me.useRef = function (E) {
      return z.H.useRef(E);
    }),
    (me.useState = function (E) {
      return z.H.useState(E);
    }),
    (me.useSyncExternalStore = function (E, G, ee) {
      return z.H.useSyncExternalStore(E, G, ee);
    }),
    (me.useTransition = function () {
      return z.H.useTransition();
    }),
    (me.version = "19.1.0"),
    me
  );
}
var v0;
function Nd() {
  return (v0 || ((v0 = 1), (Su.exports = sb())), Su.exports);
}
var A = Nd();
const Re = nb(A);
var Tu = { exports: {} },
  Os = {},
  Mu = { exports: {} },
  Eu = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var y0;
function rb() {
  return (
    y0 ||
      ((y0 = 1),
      (function (t) {
        function i(L, K) {
          var W = L.length;
          L.push(K);
          e: for (; 0 < W; ) {
            var ne = (W - 1) >>> 1,
              E = L[ne];
            if (0 < o(E, K)) ((L[ne] = K), (L[W] = E), (W = ne));
            else break e;
          }
        }
        function s(L) {
          return L.length === 0 ? null : L[0];
        }
        function r(L) {
          if (L.length === 0) return null;
          var K = L[0],
            W = L.pop();
          if (W !== K) {
            L[0] = W;
            e: for (var ne = 0, E = L.length, G = E >>> 1; ne < G; ) {
              var ee = 2 * (ne + 1) - 1,
                J = L[ee],
                ae = ee + 1,
                we = L[ae];
              if (0 > o(J, W))
                ae < E && 0 > o(we, J)
                  ? ((L[ne] = we), (L[ae] = W), (ne = ae))
                  : ((L[ne] = J), (L[ee] = W), (ne = ee));
              else if (ae < E && 0 > o(we, W))
                ((L[ne] = we), (L[ae] = W), (ne = ae));
              else break e;
            }
          }
          return K;
        }
        function o(L, K) {
          var W = L.sortIndex - K.sortIndex;
          return W !== 0 ? W : L.id - K.id;
        }
        if (
          ((t.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var c = performance;
          t.unstable_now = function () {
            return c.now();
          };
        } else {
          var d = Date,
            m = d.now();
          t.unstable_now = function () {
            return d.now() - m;
          };
        }
        var p = [],
          g = [],
          v = 1,
          y = null,
          b = 3,
          T = !1,
          S = !1,
          C = !1,
          O = !1,
          M = typeof setTimeout == "function" ? setTimeout : null,
          D = typeof clearTimeout == "function" ? clearTimeout : null,
          R = typeof setImmediate < "u" ? setImmediate : null;
        function U(L) {
          for (var K = s(g); K !== null; ) {
            if (K.callback === null) r(g);
            else if (K.startTime <= L)
              (r(g), (K.sortIndex = K.expirationTime), i(p, K));
            else break;
            K = s(g);
          }
        }
        function z(L) {
          if (((C = !1), U(L), !S))
            if (s(p) !== null) ((S = !0), F || ((F = !0), te()));
            else {
              var K = s(g);
              K !== null && xe(z, K.startTime - L);
            }
        }
        var F = !1,
          Z = -1,
          H = 5,
          I = -1;
        function Q() {
          return O ? !0 : !(t.unstable_now() - I < H);
        }
        function $() {
          if (((O = !1), F)) {
            var L = t.unstable_now();
            I = L;
            var K = !0;
            try {
              e: {
                ((S = !1), C && ((C = !1), D(Z), (Z = -1)), (T = !0));
                var W = b;
                try {
                  t: {
                    for (
                      U(L), y = s(p);
                      y !== null && !(y.expirationTime > L && Q());
                    ) {
                      var ne = y.callback;
                      if (typeof ne == "function") {
                        ((y.callback = null), (b = y.priorityLevel));
                        var E = ne(y.expirationTime <= L);
                        if (((L = t.unstable_now()), typeof E == "function")) {
                          ((y.callback = E), U(L), (K = !0));
                          break t;
                        }
                        (y === s(p) && r(p), U(L));
                      } else r(p);
                      y = s(p);
                    }
                    if (y !== null) K = !0;
                    else {
                      var G = s(g);
                      (G !== null && xe(z, G.startTime - L), (K = !1));
                    }
                  }
                  break e;
                } finally {
                  ((y = null), (b = W), (T = !1));
                }
                K = void 0;
              }
            } finally {
              K ? te() : (F = !1);
            }
          }
        }
        var te;
        if (typeof R == "function")
          te = function () {
            R($);
          };
        else if (typeof MessageChannel < "u") {
          var he = new MessageChannel(),
            Me = he.port2;
          ((he.port1.onmessage = $),
            (te = function () {
              Me.postMessage(null);
            }));
        } else
          te = function () {
            M($, 0);
          };
        function xe(L, K) {
          Z = M(function () {
            L(t.unstable_now());
          }, K);
        }
        ((t.unstable_IdlePriority = 5),
          (t.unstable_ImmediatePriority = 1),
          (t.unstable_LowPriority = 4),
          (t.unstable_NormalPriority = 3),
          (t.unstable_Profiling = null),
          (t.unstable_UserBlockingPriority = 2),
          (t.unstable_cancelCallback = function (L) {
            L.callback = null;
          }),
          (t.unstable_forceFrameRate = function (L) {
            0 > L || 125 < L
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (H = 0 < L ? Math.floor(1e3 / L) : 5);
          }),
          (t.unstable_getCurrentPriorityLevel = function () {
            return b;
          }),
          (t.unstable_next = function (L) {
            switch (b) {
              case 1:
              case 2:
              case 3:
                var K = 3;
                break;
              default:
                K = b;
            }
            var W = b;
            b = K;
            try {
              return L();
            } finally {
              b = W;
            }
          }),
          (t.unstable_requestPaint = function () {
            O = !0;
          }),
          (t.unstable_runWithPriority = function (L, K) {
            switch (L) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                L = 3;
            }
            var W = b;
            b = L;
            try {
              return K();
            } finally {
              b = W;
            }
          }),
          (t.unstable_scheduleCallback = function (L, K, W) {
            var ne = t.unstable_now();
            switch (
              (typeof W == "object" && W !== null
                ? ((W = W.delay),
                  (W = typeof W == "number" && 0 < W ? ne + W : ne))
                : (W = ne),
              L)
            ) {
              case 1:
                var E = -1;
                break;
              case 2:
                E = 250;
                break;
              case 5:
                E = 1073741823;
                break;
              case 4:
                E = 1e4;
                break;
              default:
                E = 5e3;
            }
            return (
              (E = W + E),
              (L = {
                id: v++,
                callback: K,
                priorityLevel: L,
                startTime: W,
                expirationTime: E,
                sortIndex: -1,
              }),
              W > ne
                ? ((L.sortIndex = W),
                  i(g, L),
                  s(p) === null &&
                    L === s(g) &&
                    (C ? (D(Z), (Z = -1)) : (C = !0), xe(z, W - ne)))
                : ((L.sortIndex = E),
                  i(p, L),
                  S || T || ((S = !0), F || ((F = !0), te()))),
              L
            );
          }),
          (t.unstable_shouldYield = Q),
          (t.unstable_wrapCallback = function (L) {
            var K = b;
            return function () {
              var W = b;
              b = K;
              try {
                return L.apply(this, arguments);
              } finally {
                b = W;
              }
            };
          }));
      })(Eu)),
    Eu
  );
}
var x0;
function lb() {
  return (x0 || ((x0 = 1), (Mu.exports = rb())), Mu.exports);
}
var Au = { exports: {} },
  lt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var b0;
function ob() {
  if (b0) return lt;
  b0 = 1;
  var t = Nd();
  function i(p) {
    var g = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var v = 2; v < arguments.length; v++)
        g += "&args[]=" + encodeURIComponent(arguments[v]);
    }
    return (
      "Minified React error #" +
      p +
      "; visit " +
      g +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function s() {}
  var r = {
      d: {
        f: s,
        r: function () {
          throw Error(i(522));
        },
        D: s,
        C: s,
        L: s,
        m: s,
        X: s,
        S: s,
        M: s,
      },
      p: 0,
      findDOMNode: null,
    },
    o = Symbol.for("react.portal");
  function c(p, g, v) {
    var y =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: y == null ? null : "" + y,
      children: p,
      containerInfo: g,
      implementation: v,
    };
  }
  var d = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function m(p, g) {
    if (p === "font") return "";
    if (typeof g == "string") return g === "use-credentials" ? g : "";
  }
  return (
    (lt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r),
    (lt.createPortal = function (p, g) {
      var v =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!g || (g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11))
        throw Error(i(299));
      return c(p, g, null, v);
    }),
    (lt.flushSync = function (p) {
      var g = d.T,
        v = r.p;
      try {
        if (((d.T = null), (r.p = 2), p)) return p();
      } finally {
        ((d.T = g), (r.p = v), r.d.f());
      }
    }),
    (lt.preconnect = function (p, g) {
      typeof p == "string" &&
        (g
          ? ((g = g.crossOrigin),
            (g =
              typeof g == "string"
                ? g === "use-credentials"
                  ? g
                  : ""
                : void 0))
          : (g = null),
        r.d.C(p, g));
    }),
    (lt.prefetchDNS = function (p) {
      typeof p == "string" && r.d.D(p);
    }),
    (lt.preinit = function (p, g) {
      if (typeof p == "string" && g && typeof g.as == "string") {
        var v = g.as,
          y = m(v, g.crossOrigin),
          b = typeof g.integrity == "string" ? g.integrity : void 0,
          T = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
        v === "style"
          ? r.d.S(p, typeof g.precedence == "string" ? g.precedence : void 0, {
              crossOrigin: y,
              integrity: b,
              fetchPriority: T,
            })
          : v === "script" &&
            r.d.X(p, {
              crossOrigin: y,
              integrity: b,
              fetchPriority: T,
              nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            });
      }
    }),
    (lt.preinitModule = function (p, g) {
      if (typeof p == "string")
        if (typeof g == "object" && g !== null) {
          if (g.as == null || g.as === "script") {
            var v = m(g.as, g.crossOrigin);
            r.d.M(p, {
              crossOrigin: v,
              integrity: typeof g.integrity == "string" ? g.integrity : void 0,
              nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            });
          }
        } else g == null && r.d.M(p);
    }),
    (lt.preload = function (p, g) {
      if (
        typeof p == "string" &&
        typeof g == "object" &&
        g !== null &&
        typeof g.as == "string"
      ) {
        var v = g.as,
          y = m(v, g.crossOrigin);
        r.d.L(p, v, {
          crossOrigin: y,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          type: typeof g.type == "string" ? g.type : void 0,
          fetchPriority:
            typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
          referrerPolicy:
            typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
          imageSrcSet:
            typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
          imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
          media: typeof g.media == "string" ? g.media : void 0,
        });
      }
    }),
    (lt.preloadModule = function (p, g) {
      if (typeof p == "string")
        if (g) {
          var v = m(g.as, g.crossOrigin);
          r.d.m(p, {
            as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
            crossOrigin: v,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          });
        } else r.d.m(p);
    }),
    (lt.requestFormReset = function (p) {
      r.d.r(p);
    }),
    (lt.unstable_batchedUpdates = function (p, g) {
      return p(g);
    }),
    (lt.useFormState = function (p, g, v) {
      return d.H.useFormState(p, g, v);
    }),
    (lt.useFormStatus = function () {
      return d.H.useHostTransitionStatus();
    }),
    (lt.version = "19.1.0"),
    lt
  );
}
var w0;
function cb() {
  if (w0) return Au.exports;
  w0 = 1;
  function t() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (i) {
        console.error(i);
      }
  }
  return (t(), (Au.exports = ob()), Au.exports);
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var S0;
function ub() {
  if (S0) return Os;
  S0 = 1;
  var t = lb(),
    i = Nd(),
    s = cb();
  function r(e) {
    var n = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      n += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        n += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      n +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function o(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function c(e) {
    var n = e,
      a = e;
    if (e.alternate) for (; n.return; ) n = n.return;
    else {
      e = n;
      do ((n = e), (n.flags & 4098) !== 0 && (a = n.return), (e = n.return));
      while (e);
    }
    return n.tag === 3 ? a : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (
        (n === null && ((e = e.alternate), e !== null && (n = e.memoizedState)),
        n !== null)
      )
        return n.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (c(e) !== e) throw Error(r(188));
  }
  function p(e) {
    var n = e.alternate;
    if (!n) {
      if (((n = c(e)), n === null)) throw Error(r(188));
      return n !== e ? null : e;
    }
    for (var a = e, l = n; ; ) {
      var u = a.return;
      if (u === null) break;
      var f = u.alternate;
      if (f === null) {
        if (((l = u.return), l !== null)) {
          a = l;
          continue;
        }
        break;
      }
      if (u.child === f.child) {
        for (f = u.child; f; ) {
          if (f === a) return (m(u), e);
          if (f === l) return (m(u), n);
          f = f.sibling;
        }
        throw Error(r(188));
      }
      if (a.return !== l.return) ((a = u), (l = f));
      else {
        for (var x = !1, w = u.child; w; ) {
          if (w === a) {
            ((x = !0), (a = u), (l = f));
            break;
          }
          if (w === l) {
            ((x = !0), (l = u), (a = f));
            break;
          }
          w = w.sibling;
        }
        if (!x) {
          for (w = f.child; w; ) {
            if (w === a) {
              ((x = !0), (a = f), (l = u));
              break;
            }
            if (w === l) {
              ((x = !0), (l = f), (a = u));
              break;
            }
            w = w.sibling;
          }
          if (!x) throw Error(r(189));
        }
      }
      if (a.alternate !== l) throw Error(r(190));
    }
    if (a.tag !== 3) throw Error(r(188));
    return a.stateNode.current === a ? e : n;
  }
  function g(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e;
    for (e = e.child; e !== null; ) {
      if (((n = g(e)), n !== null)) return n;
      e = e.sibling;
    }
    return null;
  }
  var v = Object.assign,
    y = Symbol.for("react.element"),
    b = Symbol.for("react.transitional.element"),
    T = Symbol.for("react.portal"),
    S = Symbol.for("react.fragment"),
    C = Symbol.for("react.strict_mode"),
    O = Symbol.for("react.profiler"),
    M = Symbol.for("react.provider"),
    D = Symbol.for("react.consumer"),
    R = Symbol.for("react.context"),
    U = Symbol.for("react.forward_ref"),
    z = Symbol.for("react.suspense"),
    F = Symbol.for("react.suspense_list"),
    Z = Symbol.for("react.memo"),
    H = Symbol.for("react.lazy"),
    I = Symbol.for("react.activity"),
    Q = Symbol.for("react.memo_cache_sentinel"),
    $ = Symbol.iterator;
  function te(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = ($ && e[$]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var he = Symbol.for("react.client.reference");
  function Me(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === he ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case S:
        return "Fragment";
      case O:
        return "Profiler";
      case C:
        return "StrictMode";
      case z:
        return "Suspense";
      case F:
        return "SuspenseList";
      case I:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case T:
          return "Portal";
        case R:
          return (e.displayName || "Context") + ".Provider";
        case D:
          return (e._context.displayName || "Context") + ".Consumer";
        case U:
          var n = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = n.displayName || n.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case Z:
          return (
            (n = e.displayName || null),
            n !== null ? n : Me(e.type) || "Memo"
          );
        case H:
          ((n = e._payload), (e = e._init));
          try {
            return Me(e(n));
          } catch {}
      }
    return null;
  }
  var xe = Array.isArray,
    L = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    K = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    W = { pending: !1, data: null, method: null, action: null },
    ne = [],
    E = -1;
  function G(e) {
    return { current: e };
  }
  function ee(e) {
    0 > E || ((e.current = ne[E]), (ne[E] = null), E--);
  }
  function J(e, n) {
    (E++, (ne[E] = e.current), (e.current = n));
  }
  var ae = G(null),
    we = G(null),
    fe = G(null),
    yt = G(null);
  function Pe(e, n) {
    switch ((J(fe, n), J(we, e), J(ae, null), n.nodeType)) {
      case 9:
      case 11:
        e = (e = n.documentElement) && (e = e.namespaceURI) ? Gp(e) : 0;
        break;
      default:
        if (((e = n.tagName), (n = n.namespaceURI)))
          ((n = Gp(n)), (e = qp(n, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (ee(ae), J(ae, e));
  }
  function Dn() {
    (ee(ae), ee(we), ee(fe));
  }
  function so(e) {
    e.memoizedState !== null && J(yt, e);
    var n = ae.current,
      a = qp(n, e.type);
    n !== a && (J(we, e), J(ae, a));
  }
  function or(e) {
    (we.current === e && (ee(ae), ee(we)),
      yt.current === e && (ee(yt), (As._currentValue = W)));
  }
  var ro = Object.prototype.hasOwnProperty,
    lo = t.unstable_scheduleCallback,
    oo = t.unstable_cancelCallback,
    zy = t.unstable_shouldYield,
    Ly = t.unstable_requestPaint,
    Ft = t.unstable_now,
    ky = t.unstable_getCurrentPriorityLevel,
    Sf = t.unstable_ImmediatePriority,
    Tf = t.unstable_UserBlockingPriority,
    cr = t.unstable_NormalPriority,
    By = t.unstable_LowPriority,
    Mf = t.unstable_IdlePriority,
    Vy = t.log,
    _y = t.unstable_setDisableYieldValue,
    za = null,
    xt = null;
  function On(e) {
    if (
      (typeof Vy == "function" && _y(e),
      xt && typeof xt.setStrictMode == "function")
    )
      try {
        xt.setStrictMode(za, e);
      } catch {}
  }
  var bt = Math.clz32 ? Math.clz32 : Gy,
    Uy = Math.log,
    Hy = Math.LN2;
  function Gy(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Uy(e) / Hy) | 0)) | 0);
  }
  var ur = 256,
    dr = 4194304;
  function ci(e) {
    var n = e & 42;
    if (n !== 0) return n;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function fr(e, n, a) {
    var l = e.pendingLanes;
    if (l === 0) return 0;
    var u = 0,
      f = e.suspendedLanes,
      x = e.pingedLanes;
    e = e.warmLanes;
    var w = l & 134217727;
    return (
      w !== 0
        ? ((l = w & ~f),
          l !== 0
            ? (u = ci(l))
            : ((x &= w),
              x !== 0
                ? (u = ci(x))
                : a || ((a = w & ~e), a !== 0 && (u = ci(a)))))
        : ((w = l & ~f),
          w !== 0
            ? (u = ci(w))
            : x !== 0
              ? (u = ci(x))
              : a || ((a = l & ~e), a !== 0 && (u = ci(a)))),
      u === 0
        ? 0
        : n !== 0 &&
            n !== u &&
            (n & f) === 0 &&
            ((f = u & -u),
            (a = n & -n),
            f >= a || (f === 32 && (a & 4194048) !== 0))
          ? n
          : u
    );
  }
  function La(e, n) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & n) === 0;
  }
  function qy(e, n) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return n + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return n + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ef() {
    var e = ur;
    return ((ur <<= 1), (ur & 4194048) === 0 && (ur = 256), e);
  }
  function Af() {
    var e = dr;
    return ((dr <<= 1), (dr & 62914560) === 0 && (dr = 4194304), e);
  }
  function co(e) {
    for (var n = [], a = 0; 31 > a; a++) n.push(e);
    return n;
  }
  function ka(e, n) {
    ((e.pendingLanes |= n),
      n !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function Yy(e, n, a, l, u, f) {
    var x = e.pendingLanes;
    ((e.pendingLanes = a),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= a),
      (e.entangledLanes &= a),
      (e.errorRecoveryDisabledLanes &= a),
      (e.shellSuspendCounter = 0));
    var w = e.entanglements,
      j = e.expirationTimes,
      B = e.hiddenUpdates;
    for (a = x & ~a; 0 < a; ) {
      var q = 31 - bt(a),
        X = 1 << q;
      ((w[q] = 0), (j[q] = -1));
      var V = B[q];
      if (V !== null)
        for (B[q] = null, q = 0; q < V.length; q++) {
          var _ = V[q];
          _ !== null && (_.lane &= -536870913);
        }
      a &= ~X;
    }
    (l !== 0 && jf(e, l, 0),
      f !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= f & ~(x & ~n)));
  }
  function jf(e, n, a) {
    ((e.pendingLanes |= n), (e.suspendedLanes &= ~n));
    var l = 31 - bt(n);
    ((e.entangledLanes |= n),
      (e.entanglements[l] = e.entanglements[l] | 1073741824 | (a & 4194090)));
  }
  function Cf(e, n) {
    var a = (e.entangledLanes |= n);
    for (e = e.entanglements; a; ) {
      var l = 31 - bt(a),
        u = 1 << l;
      ((u & n) | (e[l] & n) && (e[l] |= n), (a &= ~u));
    }
  }
  function uo(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function fo(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Nf() {
    var e = K.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : o0(e.type));
  }
  function Iy(e, n) {
    var a = K.p;
    try {
      return ((K.p = e), n());
    } finally {
      K.p = a;
    }
  }
  var Pn = Math.random().toString(36).slice(2),
    st = "__reactFiber$" + Pn,
    ft = "__reactProps$" + Pn,
    ki = "__reactContainer$" + Pn,
    ho = "__reactEvents$" + Pn,
    Xy = "__reactListeners$" + Pn,
    Fy = "__reactHandles$" + Pn,
    Rf = "__reactResources$" + Pn,
    Ba = "__reactMarker$" + Pn;
  function mo(e) {
    (delete e[st], delete e[ft], delete e[ho], delete e[Xy], delete e[Fy]);
  }
  function Bi(e) {
    var n = e[st];
    if (n) return n;
    for (var a = e.parentNode; a; ) {
      if ((n = a[ki] || a[st])) {
        if (
          ((a = n.alternate),
          n.child !== null || (a !== null && a.child !== null))
        )
          for (e = Fp(e); e !== null; ) {
            if ((a = e[st])) return a;
            e = Fp(e);
          }
        return n;
      }
      ((e = a), (a = e.parentNode));
    }
    return null;
  }
  function Vi(e) {
    if ((e = e[st] || e[ki])) {
      var n = e.tag;
      if (n === 5 || n === 6 || n === 13 || n === 26 || n === 27 || n === 3)
        return e;
    }
    return null;
  }
  function Va(e) {
    var n = e.tag;
    if (n === 5 || n === 26 || n === 27 || n === 6) return e.stateNode;
    throw Error(r(33));
  }
  function _i(e) {
    var n = e[Rf];
    return (
      n ||
        (n = e[Rf] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      n
    );
  }
  function We(e) {
    e[Ba] = !0;
  }
  var Df = new Set(),
    Of = {};
  function ui(e, n) {
    (Ui(e, n), Ui(e + "Capture", n));
  }
  function Ui(e, n) {
    for (Of[e] = n, e = 0; e < n.length; e++) Df.add(n[e]);
  }
  var Ky = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Pf = {},
    zf = {};
  function Zy(e) {
    return ro.call(zf, e)
      ? !0
      : ro.call(Pf, e)
        ? !1
        : Ky.test(e)
          ? (zf[e] = !0)
          : ((Pf[e] = !0), !1);
  }
  function hr(e, n, a) {
    if (Zy(n))
      if (a === null) e.removeAttribute(n);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(n);
            return;
          case "boolean":
            var l = n.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              e.removeAttribute(n);
              return;
            }
        }
        e.setAttribute(n, "" + a);
      }
  }
  function mr(e, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttribute(n, "" + a);
    }
  }
  function on(e, n, a, l) {
    if (l === null) e.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(a);
          return;
      }
      e.setAttributeNS(n, a, "" + l);
    }
  }
  var po, Lf;
  function Hi(e) {
    if (po === void 0)
      try {
        throw Error();
      } catch (a) {
        var n = a.stack.trim().match(/\n( *(at )?)/);
        ((po = (n && n[1]) || ""),
          (Lf =
            -1 <
            a.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < a.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      po +
      e +
      Lf
    );
  }
  var go = !1;
  function vo(e, n) {
    if (!e || go) return "";
    go = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function () {
          try {
            if (n) {
              var X = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(X.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(X, []);
                } catch (_) {
                  var V = _;
                }
                Reflect.construct(e, [], X);
              } else {
                try {
                  X.call();
                } catch (_) {
                  V = _;
                }
                e.call(X.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (_) {
                V = _;
              }
              (X = e()) &&
                typeof X.catch == "function" &&
                X.catch(function () {});
            }
          } catch (_) {
            if (_ && V && typeof _.stack == "string") return [_.stack, V.stack];
          }
          return [null, null];
        },
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name",
      );
      u &&
        u.configurable &&
        Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var f = l.DetermineComponentFrameRoot(),
        x = f[0],
        w = f[1];
      if (x && w) {
        var j = x.split(`
`),
          B = w.split(`
`);
        for (
          u = l = 0;
          l < j.length && !j[l].includes("DetermineComponentFrameRoot");
        )
          l++;
        for (; u < B.length && !B[u].includes("DetermineComponentFrameRoot"); )
          u++;
        if (l === j.length || u === B.length)
          for (
            l = j.length - 1, u = B.length - 1;
            1 <= l && 0 <= u && j[l] !== B[u];
          )
            u--;
        for (; 1 <= l && 0 <= u; l--, u--)
          if (j[l] !== B[u]) {
            if (l !== 1 || u !== 1)
              do
                if ((l--, u--, 0 > u || j[l] !== B[u])) {
                  var q =
                    `
` + j[l].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      q.includes("<anonymous>") &&
                      (q = q.replace("<anonymous>", e.displayName)),
                    q
                  );
                }
              while (1 <= l && 0 <= u);
            break;
          }
      }
    } finally {
      ((go = !1), (Error.prepareStackTrace = a));
    }
    return (a = e ? e.displayName || e.name : "") ? Hi(a) : "";
  }
  function Qy(e) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Hi(e.type);
      case 16:
        return Hi("Lazy");
      case 13:
        return Hi("Suspense");
      case 19:
        return Hi("SuspenseList");
      case 0:
      case 15:
        return vo(e.type, !1);
      case 11:
        return vo(e.type.render, !1);
      case 1:
        return vo(e.type, !0);
      case 31:
        return Hi("Activity");
      default:
        return "";
    }
  }
  function kf(e) {
    try {
      var n = "";
      do ((n += Qy(e)), (e = e.return));
      while (e);
      return n;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  function Nt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Bf(e) {
    var n = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (n === "checkbox" || n === "radio")
    );
  }
  function Wy(e) {
    var n = Bf(e) ? "checked" : "value",
      a = Object.getOwnPropertyDescriptor(e.constructor.prototype, n),
      l = "" + e[n];
    if (
      !e.hasOwnProperty(n) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var u = a.get,
        f = a.set;
      return (
        Object.defineProperty(e, n, {
          configurable: !0,
          get: function () {
            return u.call(this);
          },
          set: function (x) {
            ((l = "" + x), f.call(this, x));
          },
        }),
        Object.defineProperty(e, n, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (x) {
            l = "" + x;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[n]);
          },
        }
      );
    }
  }
  function pr(e) {
    e._valueTracker || (e._valueTracker = Wy(e));
  }
  function Vf(e) {
    if (!e) return !1;
    var n = e._valueTracker;
    if (!n) return !0;
    var a = n.getValue(),
      l = "";
    return (
      e && (l = Bf(e) ? (e.checked ? "true" : "false") : e.value),
      (e = l),
      e !== a ? (n.setValue(e), !0) : !1
    );
  }
  function gr(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var $y = /[\n"\\]/g;
  function Rt(e) {
    return e.replace($y, function (n) {
      return "\\" + n.charCodeAt(0).toString(16) + " ";
    });
  }
  function yo(e, n, a, l, u, f, x, w) {
    ((e.name = ""),
      x != null &&
      typeof x != "function" &&
      typeof x != "symbol" &&
      typeof x != "boolean"
        ? (e.type = x)
        : e.removeAttribute("type"),
      n != null
        ? x === "number"
          ? ((n === 0 && e.value === "") || e.value != n) &&
            (e.value = "" + Nt(n))
          : e.value !== "" + Nt(n) && (e.value = "" + Nt(n))
        : (x !== "submit" && x !== "reset") || e.removeAttribute("value"),
      n != null
        ? xo(e, x, Nt(n))
        : a != null
          ? xo(e, x, Nt(a))
          : l != null && e.removeAttribute("value"),
      u == null && f != null && (e.defaultChecked = !!f),
      u != null &&
        (e.checked = u && typeof u != "function" && typeof u != "symbol"),
      w != null &&
      typeof w != "function" &&
      typeof w != "symbol" &&
      typeof w != "boolean"
        ? (e.name = "" + Nt(w))
        : e.removeAttribute("name"));
  }
  function _f(e, n, a, l, u, f, x, w) {
    if (
      (f != null &&
        typeof f != "function" &&
        typeof f != "symbol" &&
        typeof f != "boolean" &&
        (e.type = f),
      n != null || a != null)
    ) {
      if (!((f !== "submit" && f !== "reset") || n != null)) return;
      ((a = a != null ? "" + Nt(a) : ""),
        (n = n != null ? "" + Nt(n) : a),
        w || n === e.value || (e.value = n),
        (e.defaultValue = n));
    }
    ((l = l ?? u),
      (l = typeof l != "function" && typeof l != "symbol" && !!l),
      (e.checked = w ? e.checked : !!l),
      (e.defaultChecked = !!l),
      x != null &&
        typeof x != "function" &&
        typeof x != "symbol" &&
        typeof x != "boolean" &&
        (e.name = x));
  }
  function xo(e, n, a) {
    (n === "number" && gr(e.ownerDocument) === e) ||
      e.defaultValue === "" + a ||
      (e.defaultValue = "" + a);
  }
  function Gi(e, n, a, l) {
    if (((e = e.options), n)) {
      n = {};
      for (var u = 0; u < a.length; u++) n["$" + a[u]] = !0;
      for (a = 0; a < e.length; a++)
        ((u = n.hasOwnProperty("$" + e[a].value)),
          e[a].selected !== u && (e[a].selected = u),
          u && l && (e[a].defaultSelected = !0));
    } else {
      for (a = "" + Nt(a), n = null, u = 0; u < e.length; u++) {
        if (e[u].value === a) {
          ((e[u].selected = !0), l && (e[u].defaultSelected = !0));
          return;
        }
        n !== null || e[u].disabled || (n = e[u]);
      }
      n !== null && (n.selected = !0);
    }
  }
  function Uf(e, n, a) {
    if (
      n != null &&
      ((n = "" + Nt(n)), n !== e.value && (e.value = n), a == null)
    ) {
      e.defaultValue !== n && (e.defaultValue = n);
      return;
    }
    e.defaultValue = a != null ? "" + Nt(a) : "";
  }
  function Hf(e, n, a, l) {
    if (n == null) {
      if (l != null) {
        if (a != null) throw Error(r(92));
        if (xe(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        a = l;
      }
      (a == null && (a = ""), (n = a));
    }
    ((a = Nt(n)),
      (e.defaultValue = a),
      (l = e.textContent),
      l === a && l !== "" && l !== null && (e.value = l));
  }
  function qi(e, n) {
    if (n) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = n;
        return;
      }
    }
    e.textContent = n;
  }
  var Jy = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Gf(e, n, a) {
    var l = n.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === ""
      ? l
        ? e.setProperty(n, "")
        : n === "float"
          ? (e.cssFloat = "")
          : (e[n] = "")
      : l
        ? e.setProperty(n, a)
        : typeof a != "number" || a === 0 || Jy.has(n)
          ? n === "float"
            ? (e.cssFloat = a)
            : (e[n] = ("" + a).trim())
          : (e[n] = a + "px");
  }
  function qf(e, n, a) {
    if (n != null && typeof n != "object") throw Error(r(62));
    if (((e = e.style), a != null)) {
      for (var l in a)
        !a.hasOwnProperty(l) ||
          (n != null && n.hasOwnProperty(l)) ||
          (l.indexOf("--") === 0
            ? e.setProperty(l, "")
            : l === "float"
              ? (e.cssFloat = "")
              : (e[l] = ""));
      for (var u in n)
        ((l = n[u]), n.hasOwnProperty(u) && a[u] !== l && Gf(e, u, l));
    } else for (var f in n) n.hasOwnProperty(f) && Gf(e, f, n[f]);
  }
  function bo(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var ex = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    tx =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function vr(e) {
    return tx.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  var wo = null;
  function So(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Yi = null,
    Ii = null;
  function Yf(e) {
    var n = Vi(e);
    if (n && (e = n.stateNode)) {
      var a = e[ft] || null;
      e: switch (((e = n.stateNode), n.type)) {
        case "input":
          if (
            (yo(
              e,
              a.value,
              a.defaultValue,
              a.defaultValue,
              a.checked,
              a.defaultChecked,
              a.type,
              a.name,
            ),
            (n = a.name),
            a.type === "radio" && n != null)
          ) {
            for (a = e; a.parentNode; ) a = a.parentNode;
            for (
              a = a.querySelectorAll(
                'input[name="' + Rt("" + n) + '"][type="radio"]',
              ),
                n = 0;
              n < a.length;
              n++
            ) {
              var l = a[n];
              if (l !== e && l.form === e.form) {
                var u = l[ft] || null;
                if (!u) throw Error(r(90));
                yo(
                  l,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name,
                );
              }
            }
            for (n = 0; n < a.length; n++)
              ((l = a[n]), l.form === e.form && Vf(l));
          }
          break e;
        case "textarea":
          Uf(e, a.value, a.defaultValue);
          break e;
        case "select":
          ((n = a.value), n != null && Gi(e, !!a.multiple, n, !1));
      }
    }
  }
  var To = !1;
  function If(e, n, a) {
    if (To) return e(n, a);
    To = !0;
    try {
      var l = e(n);
      return l;
    } finally {
      if (
        ((To = !1),
        (Yi !== null || Ii !== null) &&
          (nl(), Yi && ((n = Yi), (e = Ii), (Ii = Yi = null), Yf(n), e)))
      )
        for (n = 0; n < e.length; n++) Yf(e[n]);
    }
  }
  function _a(e, n) {
    var a = e.stateNode;
    if (a === null) return null;
    var l = a[ft] || null;
    if (l === null) return null;
    a = l[n];
    e: switch (n) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((l = !l.disabled) ||
          ((e = e.type),
          (l = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !l));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function") throw Error(r(231, n, typeof a));
    return a;
  }
  var cn = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Mo = !1;
  if (cn)
    try {
      var Ua = {};
      (Object.defineProperty(Ua, "passive", {
        get: function () {
          Mo = !0;
        },
      }),
        window.addEventListener("test", Ua, Ua),
        window.removeEventListener("test", Ua, Ua));
    } catch {
      Mo = !1;
    }
  var zn = null,
    Eo = null,
    yr = null;
  function Xf() {
    if (yr) return yr;
    var e,
      n = Eo,
      a = n.length,
      l,
      u = "value" in zn ? zn.value : zn.textContent,
      f = u.length;
    for (e = 0; e < a && n[e] === u[e]; e++);
    var x = a - e;
    for (l = 1; l <= x && n[a - l] === u[f - l]; l++);
    return (yr = u.slice(e, 1 < l ? 1 - l : void 0));
  }
  function xr(e) {
    var n = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && n === 13 && (e = 13))
        : (e = n),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function br() {
    return !0;
  }
  function Ff() {
    return !1;
  }
  function ht(e) {
    function n(a, l, u, f, x) {
      ((this._reactName = a),
        (this._targetInst = u),
        (this.type = l),
        (this.nativeEvent = f),
        (this.target = x),
        (this.currentTarget = null));
      for (var w in e)
        e.hasOwnProperty(w) && ((a = e[w]), (this[w] = a ? a(f) : f[w]));
      return (
        (this.isDefaultPrevented = (
          f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1
        )
          ? br
          : Ff),
        (this.isPropagationStopped = Ff),
        this
      );
    }
    return (
      v(n.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var a = this.nativeEvent;
          a &&
            (a.preventDefault
              ? a.preventDefault()
              : typeof a.returnValue != "unknown" && (a.returnValue = !1),
            (this.isDefaultPrevented = br));
        },
        stopPropagation: function () {
          var a = this.nativeEvent;
          a &&
            (a.stopPropagation
              ? a.stopPropagation()
              : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
            (this.isPropagationStopped = br));
        },
        persist: function () {},
        isPersistent: br,
      }),
      n
    );
  }
  var di = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    wr = ht(di),
    Ha = v({}, di, { view: 0, detail: 0 }),
    nx = ht(Ha),
    Ao,
    jo,
    Ga,
    Sr = v({}, Ha, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: No,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Ga &&
              (Ga && e.type === "mousemove"
                ? ((Ao = e.screenX - Ga.screenX), (jo = e.screenY - Ga.screenY))
                : (jo = Ao = 0),
              (Ga = e)),
            Ao);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : jo;
      },
    }),
    Kf = ht(Sr),
    ix = v({}, Sr, { dataTransfer: 0 }),
    ax = ht(ix),
    sx = v({}, Ha, { relatedTarget: 0 }),
    Co = ht(sx),
    rx = v({}, di, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    lx = ht(rx),
    ox = v({}, di, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    cx = ht(ox),
    ux = v({}, di, { data: 0 }),
    Zf = ht(ux),
    dx = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    fx = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    hx = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function mx(e) {
    var n = this.nativeEvent;
    return n.getModifierState
      ? n.getModifierState(e)
      : (e = hx[e])
        ? !!n[e]
        : !1;
  }
  function No() {
    return mx;
  }
  var px = v({}, Ha, {
      key: function (e) {
        if (e.key) {
          var n = dx[e.key] || e.key;
          if (n !== "Unidentified") return n;
        }
        return e.type === "keypress"
          ? ((e = xr(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? fx[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: No,
      charCode: function (e) {
        return e.type === "keypress" ? xr(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? xr(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    gx = ht(px),
    vx = v({}, Sr, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    Qf = ht(vx),
    yx = v({}, Ha, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: No,
    }),
    xx = ht(yx),
    bx = v({}, di, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    wx = ht(bx),
    Sx = v({}, Sr, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Tx = ht(Sx),
    Mx = v({}, di, { newState: 0, oldState: 0 }),
    Ex = ht(Mx),
    Ax = [9, 13, 27, 32],
    Ro = cn && "CompositionEvent" in window,
    qa = null;
  cn && "documentMode" in document && (qa = document.documentMode);
  var jx = cn && "TextEvent" in window && !qa,
    Wf = cn && (!Ro || (qa && 8 < qa && 11 >= qa)),
    $f = " ",
    Jf = !1;
  function eh(e, n) {
    switch (e) {
      case "keyup":
        return Ax.indexOf(n.keyCode) !== -1;
      case "keydown":
        return n.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function th(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var Xi = !1;
  function Cx(e, n) {
    switch (e) {
      case "compositionend":
        return th(n);
      case "keypress":
        return n.which !== 32 ? null : ((Jf = !0), $f);
      case "textInput":
        return ((e = n.data), e === $f && Jf ? null : e);
      default:
        return null;
    }
  }
  function Nx(e, n) {
    if (Xi)
      return e === "compositionend" || (!Ro && eh(e, n))
        ? ((e = Xf()), (yr = Eo = zn = null), (Xi = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(n.ctrlKey || n.altKey || n.metaKey) || (n.ctrlKey && n.altKey)) {
          if (n.char && 1 < n.char.length) return n.char;
          if (n.which) return String.fromCharCode(n.which);
        }
        return null;
      case "compositionend":
        return Wf && n.locale !== "ko" ? null : n.data;
      default:
        return null;
    }
  }
  var Rx = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function nh(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return n === "input" ? !!Rx[e.type] : n === "textarea";
  }
  function ih(e, n, a, l) {
    (Yi ? (Ii ? Ii.push(l) : (Ii = [l])) : (Yi = l),
      (n = ol(n, "onChange")),
      0 < n.length &&
        ((a = new wr("onChange", "change", null, a, l)),
        e.push({ event: a, listeners: n })));
  }
  var Ya = null,
    Ia = null;
  function Dx(e) {
    Bp(e, 0);
  }
  function Tr(e) {
    var n = Va(e);
    if (Vf(n)) return e;
  }
  function ah(e, n) {
    if (e === "change") return n;
  }
  var sh = !1;
  if (cn) {
    var Do;
    if (cn) {
      var Oo = "oninput" in document;
      if (!Oo) {
        var rh = document.createElement("div");
        (rh.setAttribute("oninput", "return;"),
          (Oo = typeof rh.oninput == "function"));
      }
      Do = Oo;
    } else Do = !1;
    sh = Do && (!document.documentMode || 9 < document.documentMode);
  }
  function lh() {
    Ya && (Ya.detachEvent("onpropertychange", oh), (Ia = Ya = null));
  }
  function oh(e) {
    if (e.propertyName === "value" && Tr(Ia)) {
      var n = [];
      (ih(n, Ia, e, So(e)), If(Dx, n));
    }
  }
  function Ox(e, n, a) {
    e === "focusin"
      ? (lh(), (Ya = n), (Ia = a), Ya.attachEvent("onpropertychange", oh))
      : e === "focusout" && lh();
  }
  function Px(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Tr(Ia);
  }
  function zx(e, n) {
    if (e === "click") return Tr(n);
  }
  function Lx(e, n) {
    if (e === "input" || e === "change") return Tr(n);
  }
  function kx(e, n) {
    return (e === n && (e !== 0 || 1 / e === 1 / n)) || (e !== e && n !== n);
  }
  var wt = typeof Object.is == "function" ? Object.is : kx;
  function Xa(e, n) {
    if (wt(e, n)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof n != "object" ||
      n === null
    )
      return !1;
    var a = Object.keys(e),
      l = Object.keys(n);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var u = a[l];
      if (!ro.call(n, u) || !wt(e[u], n[u])) return !1;
    }
    return !0;
  }
  function ch(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function uh(e, n) {
    var a = ch(e);
    e = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (((l = e + a.textContent.length), e <= n && l >= n))
          return { node: a, offset: n - e };
        e = l;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = ch(a);
    }
  }
  function dh(e, n) {
    return e && n
      ? e === n
        ? !0
        : e && e.nodeType === 3
          ? !1
          : n && n.nodeType === 3
            ? dh(e, n.parentNode)
            : "contains" in e
              ? e.contains(n)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(n) & 16)
                : !1
      : !1;
  }
  function fh(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var n = gr(e.document); n instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof n.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = n.contentWindow;
      else break;
      n = gr(e.document);
    }
    return n;
  }
  function Po(e) {
    var n = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      n &&
      ((n === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        n === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var Bx = cn && "documentMode" in document && 11 >= document.documentMode,
    Fi = null,
    zo = null,
    Fa = null,
    Lo = !1;
  function hh(e, n, a) {
    var l =
      a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Lo ||
      Fi == null ||
      Fi !== gr(l) ||
      ((l = Fi),
      "selectionStart" in l && Po(l)
        ? (l = { start: l.selectionStart, end: l.selectionEnd })
        : ((l = (
            (l.ownerDocument && l.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset,
          })),
      (Fa && Xa(Fa, l)) ||
        ((Fa = l),
        (l = ol(zo, "onSelect")),
        0 < l.length &&
          ((n = new wr("onSelect", "select", null, n, a)),
          e.push({ event: n, listeners: l }),
          (n.target = Fi))));
  }
  function fi(e, n) {
    var a = {};
    return (
      (a[e.toLowerCase()] = n.toLowerCase()),
      (a["Webkit" + e] = "webkit" + n),
      (a["Moz" + e] = "moz" + n),
      a
    );
  }
  var Ki = {
      animationend: fi("Animation", "AnimationEnd"),
      animationiteration: fi("Animation", "AnimationIteration"),
      animationstart: fi("Animation", "AnimationStart"),
      transitionrun: fi("Transition", "TransitionRun"),
      transitionstart: fi("Transition", "TransitionStart"),
      transitioncancel: fi("Transition", "TransitionCancel"),
      transitionend: fi("Transition", "TransitionEnd"),
    },
    ko = {},
    mh = {};
  cn &&
    ((mh = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Ki.animationend.animation,
      delete Ki.animationiteration.animation,
      delete Ki.animationstart.animation),
    "TransitionEvent" in window || delete Ki.transitionend.transition);
  function hi(e) {
    if (ko[e]) return ko[e];
    if (!Ki[e]) return e;
    var n = Ki[e],
      a;
    for (a in n) if (n.hasOwnProperty(a) && a in mh) return (ko[e] = n[a]);
    return e;
  }
  var ph = hi("animationend"),
    gh = hi("animationiteration"),
    vh = hi("animationstart"),
    Vx = hi("transitionrun"),
    _x = hi("transitionstart"),
    Ux = hi("transitioncancel"),
    yh = hi("transitionend"),
    xh = new Map(),
    Bo =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Bo.push("scrollEnd");
  function Gt(e, n) {
    (xh.set(e, n), ui(n, [e]));
  }
  var bh = new WeakMap();
  function Dt(e, n) {
    if (typeof e == "object" && e !== null) {
      var a = bh.get(e);
      return a !== void 0
        ? a
        : ((n = { value: e, source: n, stack: kf(n) }), bh.set(e, n), n);
    }
    return { value: e, source: n, stack: kf(n) };
  }
  var Ot = [],
    Zi = 0,
    Vo = 0;
  function Mr() {
    for (var e = Zi, n = (Vo = Zi = 0); n < e; ) {
      var a = Ot[n];
      Ot[n++] = null;
      var l = Ot[n];
      Ot[n++] = null;
      var u = Ot[n];
      Ot[n++] = null;
      var f = Ot[n];
      if (((Ot[n++] = null), l !== null && u !== null)) {
        var x = l.pending;
        (x === null ? (u.next = u) : ((u.next = x.next), (x.next = u)),
          (l.pending = u));
      }
      f !== 0 && wh(a, u, f);
    }
  }
  function Er(e, n, a, l) {
    ((Ot[Zi++] = e),
      (Ot[Zi++] = n),
      (Ot[Zi++] = a),
      (Ot[Zi++] = l),
      (Vo |= l),
      (e.lanes |= l),
      (e = e.alternate),
      e !== null && (e.lanes |= l));
  }
  function _o(e, n, a, l) {
    return (Er(e, n, a, l), Ar(e));
  }
  function Qi(e, n) {
    return (Er(e, null, null, n), Ar(e));
  }
  function wh(e, n, a) {
    e.lanes |= a;
    var l = e.alternate;
    l !== null && (l.lanes |= a);
    for (var u = !1, f = e.return; f !== null; )
      ((f.childLanes |= a),
        (l = f.alternate),
        l !== null && (l.childLanes |= a),
        f.tag === 22 &&
          ((e = f.stateNode), e === null || e._visibility & 1 || (u = !0)),
        (e = f),
        (f = f.return));
    return e.tag === 3
      ? ((f = e.stateNode),
        u &&
          n !== null &&
          ((u = 31 - bt(a)),
          (e = f.hiddenUpdates),
          (l = e[u]),
          l === null ? (e[u] = [n]) : l.push(n),
          (n.lane = a | 536870912)),
        f)
      : null;
  }
  function Ar(e) {
    if (50 < ys) throw ((ys = 0), (Ic = null), Error(r(185)));
    for (var n = e.return; n !== null; ) ((e = n), (n = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var Wi = {};
  function Hx(e, n, a, l) {
    ((this.tag = e),
      (this.key = a),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = n),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = l),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function St(e, n, a, l) {
    return new Hx(e, n, a, l);
  }
  function Uo(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function un(e, n) {
    var a = e.alternate;
    return (
      a === null
        ? ((a = St(e.tag, n, e.key, e.mode)),
          (a.elementType = e.elementType),
          (a.type = e.type),
          (a.stateNode = e.stateNode),
          (a.alternate = e),
          (e.alternate = a))
        : ((a.pendingProps = n),
          (a.type = e.type),
          (a.flags = 0),
          (a.subtreeFlags = 0),
          (a.deletions = null)),
      (a.flags = e.flags & 65011712),
      (a.childLanes = e.childLanes),
      (a.lanes = e.lanes),
      (a.child = e.child),
      (a.memoizedProps = e.memoizedProps),
      (a.memoizedState = e.memoizedState),
      (a.updateQueue = e.updateQueue),
      (n = e.dependencies),
      (a.dependencies =
        n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }),
      (a.sibling = e.sibling),
      (a.index = e.index),
      (a.ref = e.ref),
      (a.refCleanup = e.refCleanup),
      a
    );
  }
  function Sh(e, n) {
    e.flags &= 65011714;
    var a = e.alternate;
    return (
      a === null
        ? ((e.childLanes = 0),
          (e.lanes = n),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = a.childLanes),
          (e.lanes = a.lanes),
          (e.child = a.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = a.memoizedProps),
          (e.memoizedState = a.memoizedState),
          (e.updateQueue = a.updateQueue),
          (e.type = a.type),
          (n = a.dependencies),
          (e.dependencies =
            n === null
              ? null
              : { lanes: n.lanes, firstContext: n.firstContext })),
      e
    );
  }
  function jr(e, n, a, l, u, f) {
    var x = 0;
    if (((l = e), typeof e == "function")) Uo(e) && (x = 1);
    else if (typeof e == "string")
      x = q2(e, a, ae.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (e) {
        case I:
          return ((e = St(31, a, n, u)), (e.elementType = I), (e.lanes = f), e);
        case S:
          return mi(a.children, u, f, n);
        case C:
          ((x = 8), (u |= 24));
          break;
        case O:
          return (
            (e = St(12, a, n, u | 2)),
            (e.elementType = O),
            (e.lanes = f),
            e
          );
        case z:
          return ((e = St(13, a, n, u)), (e.elementType = z), (e.lanes = f), e);
        case F:
          return ((e = St(19, a, n, u)), (e.elementType = F), (e.lanes = f), e);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case M:
              case R:
                x = 10;
                break e;
              case D:
                x = 9;
                break e;
              case U:
                x = 11;
                break e;
              case Z:
                x = 14;
                break e;
              case H:
                ((x = 16), (l = null));
                break e;
            }
          ((x = 29),
            (a = Error(r(130, e === null ? "null" : typeof e, ""))),
            (l = null));
      }
    return (
      (n = St(x, a, n, u)),
      (n.elementType = e),
      (n.type = l),
      (n.lanes = f),
      n
    );
  }
  function mi(e, n, a, l) {
    return ((e = St(7, e, l, n)), (e.lanes = a), e);
  }
  function Ho(e, n, a) {
    return ((e = St(6, e, null, n)), (e.lanes = a), e);
  }
  function Go(e, n, a) {
    return (
      (n = St(4, e.children !== null ? e.children : [], e.key, n)),
      (n.lanes = a),
      (n.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      n
    );
  }
  var $i = [],
    Ji = 0,
    Cr = null,
    Nr = 0,
    Pt = [],
    zt = 0,
    pi = null,
    dn = 1,
    fn = "";
  function gi(e, n) {
    (($i[Ji++] = Nr), ($i[Ji++] = Cr), (Cr = e), (Nr = n));
  }
  function Th(e, n, a) {
    ((Pt[zt++] = dn), (Pt[zt++] = fn), (Pt[zt++] = pi), (pi = e));
    var l = dn;
    e = fn;
    var u = 32 - bt(l) - 1;
    ((l &= ~(1 << u)), (a += 1));
    var f = 32 - bt(n) + u;
    if (30 < f) {
      var x = u - (u % 5);
      ((f = (l & ((1 << x) - 1)).toString(32)),
        (l >>= x),
        (u -= x),
        (dn = (1 << (32 - bt(n) + u)) | (a << u) | l),
        (fn = f + e));
    } else ((dn = (1 << f) | (a << u) | l), (fn = e));
  }
  function qo(e) {
    e.return !== null && (gi(e, 1), Th(e, 1, 0));
  }
  function Yo(e) {
    for (; e === Cr; )
      ((Cr = $i[--Ji]), ($i[Ji] = null), (Nr = $i[--Ji]), ($i[Ji] = null));
    for (; e === pi; )
      ((pi = Pt[--zt]),
        (Pt[zt] = null),
        (fn = Pt[--zt]),
        (Pt[zt] = null),
        (dn = Pt[--zt]),
        (Pt[zt] = null));
  }
  var ct = null,
    _e = null,
    Te = !1,
    vi = null,
    Kt = !1,
    Io = Error(r(519));
  function yi(e) {
    var n = Error(r(418, ""));
    throw (Qa(Dt(n, e)), Io);
  }
  function Mh(e) {
    var n = e.stateNode,
      a = e.type,
      l = e.memoizedProps;
    switch (((n[st] = e), (n[ft] = l), a)) {
      case "dialog":
        (ye("cancel", n), ye("close", n));
        break;
      case "iframe":
      case "object":
      case "embed":
        ye("load", n);
        break;
      case "video":
      case "audio":
        for (a = 0; a < bs.length; a++) ye(bs[a], n);
        break;
      case "source":
        ye("error", n);
        break;
      case "img":
      case "image":
      case "link":
        (ye("error", n), ye("load", n));
        break;
      case "details":
        ye("toggle", n);
        break;
      case "input":
        (ye("invalid", n),
          _f(
            n,
            l.value,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name,
            !0,
          ),
          pr(n));
        break;
      case "select":
        ye("invalid", n);
        break;
      case "textarea":
        (ye("invalid", n), Hf(n, l.value, l.defaultValue, l.children), pr(n));
    }
    ((a = l.children),
      (typeof a != "string" && typeof a != "number" && typeof a != "bigint") ||
      n.textContent === "" + a ||
      l.suppressHydrationWarning === !0 ||
      Hp(n.textContent, a)
        ? (l.popover != null && (ye("beforetoggle", n), ye("toggle", n)),
          l.onScroll != null && ye("scroll", n),
          l.onScrollEnd != null && ye("scrollend", n),
          l.onClick != null && (n.onclick = cl),
          (n = !0))
        : (n = !1),
      n || yi(e));
  }
  function Eh(e) {
    for (ct = e.return; ct; )
      switch (ct.tag) {
        case 5:
        case 13:
          Kt = !1;
          return;
        case 27:
        case 3:
          Kt = !0;
          return;
        default:
          ct = ct.return;
      }
  }
  function Ka(e) {
    if (e !== ct) return !1;
    if (!Te) return (Eh(e), (Te = !0), !1);
    var n = e.tag,
      a;
    if (
      ((a = n !== 3 && n !== 27) &&
        ((a = n === 5) &&
          ((a = e.type),
          (a =
            !(a !== "form" && a !== "button") || lu(e.type, e.memoizedProps))),
        (a = !a)),
      a && _e && yi(e),
      Eh(e),
      n === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(r(317));
      e: {
        for (e = e.nextSibling, n = 0; e; ) {
          if (e.nodeType === 8)
            if (((a = e.data), a === "/$")) {
              if (n === 0) {
                _e = Yt(e.nextSibling);
                break e;
              }
              n--;
            } else (a !== "$" && a !== "$!" && a !== "$?") || n++;
          e = e.nextSibling;
        }
        _e = null;
      }
    } else
      n === 27
        ? ((n = _e), Qn(e.type) ? ((e = du), (du = null), (_e = e)) : (_e = n))
        : (_e = ct ? Yt(e.stateNode.nextSibling) : null);
    return !0;
  }
  function Za() {
    ((_e = ct = null), (Te = !1));
  }
  function Ah() {
    var e = vi;
    return (
      e !== null &&
        (gt === null ? (gt = e) : gt.push.apply(gt, e), (vi = null)),
      e
    );
  }
  function Qa(e) {
    vi === null ? (vi = [e]) : vi.push(e);
  }
  var Xo = G(null),
    xi = null,
    hn = null;
  function Ln(e, n, a) {
    (J(Xo, n._currentValue), (n._currentValue = a));
  }
  function mn(e) {
    ((e._currentValue = Xo.current), ee(Xo));
  }
  function Fo(e, n, a) {
    for (; e !== null; ) {
      var l = e.alternate;
      if (
        ((e.childLanes & n) !== n
          ? ((e.childLanes |= n), l !== null && (l.childLanes |= n))
          : l !== null && (l.childLanes & n) !== n && (l.childLanes |= n),
        e === a)
      )
        break;
      e = e.return;
    }
  }
  function Ko(e, n, a, l) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var f = u.dependencies;
      if (f !== null) {
        var x = u.child;
        f = f.firstContext;
        e: for (; f !== null; ) {
          var w = f;
          f = u;
          for (var j = 0; j < n.length; j++)
            if (w.context === n[j]) {
              ((f.lanes |= a),
                (w = f.alternate),
                w !== null && (w.lanes |= a),
                Fo(f.return, a, e),
                l || (x = null));
              break e;
            }
          f = w.next;
        }
      } else if (u.tag === 18) {
        if (((x = u.return), x === null)) throw Error(r(341));
        ((x.lanes |= a),
          (f = x.alternate),
          f !== null && (f.lanes |= a),
          Fo(x, a, e),
          (x = null));
      } else x = u.child;
      if (x !== null) x.return = u;
      else
        for (x = u; x !== null; ) {
          if (x === e) {
            x = null;
            break;
          }
          if (((u = x.sibling), u !== null)) {
            ((u.return = x.return), (x = u));
            break;
          }
          x = x.return;
        }
      u = x;
    }
  }
  function Wa(e, n, a, l) {
    e = null;
    for (var u = n, f = !1; u !== null; ) {
      if (!f) {
        if ((u.flags & 524288) !== 0) f = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var x = u.alternate;
        if (x === null) throw Error(r(387));
        if (((x = x.memoizedProps), x !== null)) {
          var w = u.type;
          wt(u.pendingProps.value, x.value) ||
            (e !== null ? e.push(w) : (e = [w]));
        }
      } else if (u === yt.current) {
        if (((x = u.alternate), x === null)) throw Error(r(387));
        x.memoizedState.memoizedState !== u.memoizedState.memoizedState &&
          (e !== null ? e.push(As) : (e = [As]));
      }
      u = u.return;
    }
    (e !== null && Ko(n, e, a, l), (n.flags |= 262144));
  }
  function Rr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!wt(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function bi(e) {
    ((xi = e),
      (hn = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function rt(e) {
    return jh(xi, e);
  }
  function Dr(e, n) {
    return (xi === null && bi(e), jh(e, n));
  }
  function jh(e, n) {
    var a = n._currentValue;
    if (((n = { context: n, memoizedValue: a, next: null }), hn === null)) {
      if (e === null) throw Error(r(308));
      ((hn = n),
        (e.dependencies = { lanes: 0, firstContext: n }),
        (e.flags |= 524288));
    } else hn = hn.next = n;
    return a;
  }
  var Gx =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              n = (this.signal = {
                aborted: !1,
                addEventListener: function (a, l) {
                  e.push(l);
                },
              });
            this.abort = function () {
              ((n.aborted = !0),
                e.forEach(function (a) {
                  return a();
                }));
            };
          },
    qx = t.unstable_scheduleCallback,
    Yx = t.unstable_NormalPriority,
    Ze = {
      $$typeof: R,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Zo() {
    return { controller: new Gx(), data: new Map(), refCount: 0 };
  }
  function $a(e) {
    (e.refCount--,
      e.refCount === 0 &&
        qx(Yx, function () {
          e.controller.abort();
        }));
  }
  var Ja = null,
    Qo = 0,
    ea = 0,
    ta = null;
  function Ix(e, n) {
    if (Ja === null) {
      var a = (Ja = []);
      ((Qo = 0),
        (ea = $c()),
        (ta = {
          status: "pending",
          value: void 0,
          then: function (l) {
            a.push(l);
          },
        }));
    }
    return (Qo++, n.then(Ch, Ch), n);
  }
  function Ch() {
    if (--Qo === 0 && Ja !== null) {
      ta !== null && (ta.status = "fulfilled");
      var e = Ja;
      ((Ja = null), (ea = 0), (ta = null));
      for (var n = 0; n < e.length; n++) (0, e[n])();
    }
  }
  function Xx(e, n) {
    var a = [],
      l = {
        status: "pending",
        value: null,
        reason: null,
        then: function (u) {
          a.push(u);
        },
      };
    return (
      e.then(
        function () {
          ((l.status = "fulfilled"), (l.value = n));
          for (var u = 0; u < a.length; u++) (0, a[u])(n);
        },
        function (u) {
          for (l.status = "rejected", l.reason = u, u = 0; u < a.length; u++)
            (0, a[u])(void 0);
        },
      ),
      l
    );
  }
  var Nh = L.S;
  L.S = function (e, n) {
    (typeof n == "object" &&
      n !== null &&
      typeof n.then == "function" &&
      Ix(e, n),
      Nh !== null && Nh(e, n));
  };
  var wi = G(null);
  function Wo() {
    var e = wi.current;
    return e !== null ? e : Oe.pooledCache;
  }
  function Or(e, n) {
    n === null ? J(wi, wi.current) : J(wi, n.pool);
  }
  function Rh() {
    var e = Wo();
    return e === null ? null : { parent: Ze._currentValue, pool: e };
  }
  var es = Error(r(460)),
    Dh = Error(r(474)),
    Pr = Error(r(542)),
    $o = { then: function () {} };
  function Oh(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function zr() {}
  function Ph(e, n, a) {
    switch (
      ((a = e[a]),
      a === void 0 ? e.push(n) : a !== n && (n.then(zr, zr), (n = a)),
      n.status)
    ) {
      case "fulfilled":
        return n.value;
      case "rejected":
        throw ((e = n.reason), Lh(e), e);
      default:
        if (typeof n.status == "string") n.then(zr, zr);
        else {
          if (((e = Oe), e !== null && 100 < e.shellSuspendCounter))
            throw Error(r(482));
          ((e = n),
            (e.status = "pending"),
            e.then(
              function (l) {
                if (n.status === "pending") {
                  var u = n;
                  ((u.status = "fulfilled"), (u.value = l));
                }
              },
              function (l) {
                if (n.status === "pending") {
                  var u = n;
                  ((u.status = "rejected"), (u.reason = l));
                }
              },
            ));
        }
        switch (n.status) {
          case "fulfilled":
            return n.value;
          case "rejected":
            throw ((e = n.reason), Lh(e), e);
        }
        throw ((ts = n), es);
    }
  }
  var ts = null;
  function zh() {
    if (ts === null) throw Error(r(459));
    var e = ts;
    return ((ts = null), e);
  }
  function Lh(e) {
    if (e === es || e === Pr) throw Error(r(483));
  }
  var kn = !1;
  function Jo(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function ec(e, n) {
    ((e = e.updateQueue),
      n.updateQueue === e &&
        (n.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function Bn(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Vn(e, n, a) {
    var l = e.updateQueue;
    if (l === null) return null;
    if (((l = l.shared), (Ee & 2) !== 0)) {
      var u = l.pending;
      return (
        u === null ? (n.next = n) : ((n.next = u.next), (u.next = n)),
        (l.pending = n),
        (n = Ar(e)),
        wh(e, null, a),
        n
      );
    }
    return (Er(e, l, n, a), Ar(e));
  }
  function ns(e, n, a) {
    if (
      ((n = n.updateQueue), n !== null && ((n = n.shared), (a & 4194048) !== 0))
    ) {
      var l = n.lanes;
      ((l &= e.pendingLanes), (a |= l), (n.lanes = a), Cf(e, a));
    }
  }
  function tc(e, n) {
    var a = e.updateQueue,
      l = e.alternate;
    if (l !== null && ((l = l.updateQueue), a === l)) {
      var u = null,
        f = null;
      if (((a = a.firstBaseUpdate), a !== null)) {
        do {
          var x = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null,
          };
          (f === null ? (u = f = x) : (f = f.next = x), (a = a.next));
        } while (a !== null);
        f === null ? (u = f = n) : (f = f.next = n);
      } else u = f = n;
      ((a = {
        baseState: l.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: f,
        shared: l.shared,
        callbacks: l.callbacks,
      }),
        (e.updateQueue = a));
      return;
    }
    ((e = a.lastBaseUpdate),
      e === null ? (a.firstBaseUpdate = n) : (e.next = n),
      (a.lastBaseUpdate = n));
  }
  var nc = !1;
  function is() {
    if (nc) {
      var e = ta;
      if (e !== null) throw e;
    }
  }
  function as(e, n, a, l) {
    nc = !1;
    var u = e.updateQueue;
    kn = !1;
    var f = u.firstBaseUpdate,
      x = u.lastBaseUpdate,
      w = u.shared.pending;
    if (w !== null) {
      u.shared.pending = null;
      var j = w,
        B = j.next;
      ((j.next = null), x === null ? (f = B) : (x.next = B), (x = j));
      var q = e.alternate;
      q !== null &&
        ((q = q.updateQueue),
        (w = q.lastBaseUpdate),
        w !== x &&
          (w === null ? (q.firstBaseUpdate = B) : (w.next = B),
          (q.lastBaseUpdate = j)));
    }
    if (f !== null) {
      var X = u.baseState;
      ((x = 0), (q = B = j = null), (w = f));
      do {
        var V = w.lane & -536870913,
          _ = V !== w.lane;
        if (_ ? (be & V) === V : (l & V) === V) {
          (V !== 0 && V === ea && (nc = !0),
            q !== null &&
              (q = q.next =
                {
                  lane: 0,
                  tag: w.tag,
                  payload: w.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var ce = e,
              re = w;
            V = n;
            var Ne = a;
            switch (re.tag) {
              case 1:
                if (((ce = re.payload), typeof ce == "function")) {
                  X = ce.call(Ne, X, V);
                  break e;
                }
                X = ce;
                break e;
              case 3:
                ce.flags = (ce.flags & -65537) | 128;
              case 0:
                if (
                  ((ce = re.payload),
                  (V = typeof ce == "function" ? ce.call(Ne, X, V) : ce),
                  V == null)
                )
                  break e;
                X = v({}, X, V);
                break e;
              case 2:
                kn = !0;
            }
          }
          ((V = w.callback),
            V !== null &&
              ((e.flags |= 64),
              _ && (e.flags |= 8192),
              (_ = u.callbacks),
              _ === null ? (u.callbacks = [V]) : _.push(V)));
        } else
          ((_ = {
            lane: V,
            tag: w.tag,
            payload: w.payload,
            callback: w.callback,
            next: null,
          }),
            q === null ? ((B = q = _), (j = X)) : (q = q.next = _),
            (x |= V));
        if (((w = w.next), w === null)) {
          if (((w = u.shared.pending), w === null)) break;
          ((_ = w),
            (w = _.next),
            (_.next = null),
            (u.lastBaseUpdate = _),
            (u.shared.pending = null));
        }
      } while (!0);
      (q === null && (j = X),
        (u.baseState = j),
        (u.firstBaseUpdate = B),
        (u.lastBaseUpdate = q),
        f === null && (u.shared.lanes = 0),
        (Xn |= x),
        (e.lanes = x),
        (e.memoizedState = X));
    }
  }
  function kh(e, n) {
    if (typeof e != "function") throw Error(r(191, e));
    e.call(n);
  }
  function Bh(e, n) {
    var a = e.callbacks;
    if (a !== null)
      for (e.callbacks = null, e = 0; e < a.length; e++) kh(a[e], n);
  }
  var na = G(null),
    Lr = G(0);
  function Vh(e, n) {
    ((e = wn), J(Lr, e), J(na, n), (wn = e | n.baseLanes));
  }
  function ic() {
    (J(Lr, wn), J(na, na.current));
  }
  function ac() {
    ((wn = Lr.current), ee(na), ee(Lr));
  }
  var _n = 0,
    pe = null,
    je = null,
    Xe = null,
    kr = !1,
    ia = !1,
    Si = !1,
    Br = 0,
    ss = 0,
    aa = null,
    Fx = 0;
  function Ge() {
    throw Error(r(321));
  }
  function sc(e, n) {
    if (n === null) return !1;
    for (var a = 0; a < n.length && a < e.length; a++)
      if (!wt(e[a], n[a])) return !1;
    return !0;
  }
  function rc(e, n, a, l, u, f) {
    return (
      (_n = f),
      (pe = n),
      (n.memoizedState = null),
      (n.updateQueue = null),
      (n.lanes = 0),
      (L.H = e === null || e.memoizedState === null ? wm : Sm),
      (Si = !1),
      (f = a(l, u)),
      (Si = !1),
      ia && (f = Uh(n, a, l, u)),
      _h(e),
      f
    );
  }
  function _h(e) {
    L.H = qr;
    var n = je !== null && je.next !== null;
    if (((_n = 0), (Xe = je = pe = null), (kr = !1), (ss = 0), (aa = null), n))
      throw Error(r(300));
    e === null ||
      $e ||
      ((e = e.dependencies), e !== null && Rr(e) && ($e = !0));
  }
  function Uh(e, n, a, l) {
    pe = e;
    var u = 0;
    do {
      if ((ia && (aa = null), (ss = 0), (ia = !1), 25 <= u))
        throw Error(r(301));
      if (((u += 1), (Xe = je = null), e.updateQueue != null)) {
        var f = e.updateQueue;
        ((f.lastEffect = null),
          (f.events = null),
          (f.stores = null),
          f.memoCache != null && (f.memoCache.index = 0));
      }
      ((L.H = e2), (f = n(a, l)));
    } while (ia);
    return f;
  }
  function Kx() {
    var e = L.H,
      n = e.useState()[0];
    return (
      (n = typeof n.then == "function" ? rs(n) : n),
      (e = e.useState()[0]),
      (je !== null ? je.memoizedState : null) !== e && (pe.flags |= 1024),
      n
    );
  }
  function lc() {
    var e = Br !== 0;
    return ((Br = 0), e);
  }
  function oc(e, n, a) {
    ((n.updateQueue = e.updateQueue), (n.flags &= -2053), (e.lanes &= ~a));
  }
  function cc(e) {
    if (kr) {
      for (e = e.memoizedState; e !== null; ) {
        var n = e.queue;
        (n !== null && (n.pending = null), (e = e.next));
      }
      kr = !1;
    }
    ((_n = 0), (Xe = je = pe = null), (ia = !1), (ss = Br = 0), (aa = null));
  }
  function mt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Xe === null ? (pe.memoizedState = Xe = e) : (Xe = Xe.next = e), Xe);
  }
  function Fe() {
    if (je === null) {
      var e = pe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = je.next;
    var n = Xe === null ? pe.memoizedState : Xe.next;
    if (n !== null) ((Xe = n), (je = e));
    else {
      if (e === null)
        throw pe.alternate === null ? Error(r(467)) : Error(r(310));
      ((je = e),
        (e = {
          memoizedState: je.memoizedState,
          baseState: je.baseState,
          baseQueue: je.baseQueue,
          queue: je.queue,
          next: null,
        }),
        Xe === null ? (pe.memoizedState = Xe = e) : (Xe = Xe.next = e));
    }
    return Xe;
  }
  function uc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function rs(e) {
    var n = ss;
    return (
      (ss += 1),
      aa === null && (aa = []),
      (e = Ph(aa, e, n)),
      (n = pe),
      (Xe === null ? n.memoizedState : Xe.next) === null &&
        ((n = n.alternate),
        (L.H = n === null || n.memoizedState === null ? wm : Sm)),
      e
    );
  }
  function Vr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return rs(e);
      if (e.$$typeof === R) return rt(e);
    }
    throw Error(r(438, String(e)));
  }
  function dc(e) {
    var n = null,
      a = pe.updateQueue;
    if ((a !== null && (n = a.memoCache), n == null)) {
      var l = pe.alternate;
      l !== null &&
        ((l = l.updateQueue),
        l !== null &&
          ((l = l.memoCache),
          l != null &&
            (n = {
              data: l.data.map(function (u) {
                return u.slice();
              }),
              index: 0,
            })));
    }
    if (
      (n == null && (n = { data: [], index: 0 }),
      a === null && ((a = uc()), (pe.updateQueue = a)),
      (a.memoCache = n),
      (a = n.data[n.index]),
      a === void 0)
    )
      for (a = n.data[n.index] = Array(e), l = 0; l < e; l++) a[l] = Q;
    return (n.index++, a);
  }
  function pn(e, n) {
    return typeof n == "function" ? n(e) : n;
  }
  function _r(e) {
    var n = Fe();
    return fc(n, je, e);
  }
  function fc(e, n, a) {
    var l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = a;
    var u = e.baseQueue,
      f = l.pending;
    if (f !== null) {
      if (u !== null) {
        var x = u.next;
        ((u.next = f.next), (f.next = x));
      }
      ((n.baseQueue = u = f), (l.pending = null));
    }
    if (((f = e.baseState), u === null)) e.memoizedState = f;
    else {
      n = u.next;
      var w = (x = null),
        j = null,
        B = n,
        q = !1;
      do {
        var X = B.lane & -536870913;
        if (X !== B.lane ? (be & X) === X : (_n & X) === X) {
          var V = B.revertLane;
          if (V === 0)
            (j !== null &&
              (j = j.next =
                {
                  lane: 0,
                  revertLane: 0,
                  action: B.action,
                  hasEagerState: B.hasEagerState,
                  eagerState: B.eagerState,
                  next: null,
                }),
              X === ea && (q = !0));
          else if ((_n & V) === V) {
            ((B = B.next), V === ea && (q = !0));
            continue;
          } else
            ((X = {
              lane: 0,
              revertLane: B.revertLane,
              action: B.action,
              hasEagerState: B.hasEagerState,
              eagerState: B.eagerState,
              next: null,
            }),
              j === null ? ((w = j = X), (x = f)) : (j = j.next = X),
              (pe.lanes |= V),
              (Xn |= V));
          ((X = B.action),
            Si && a(f, X),
            (f = B.hasEagerState ? B.eagerState : a(f, X)));
        } else
          ((V = {
            lane: X,
            revertLane: B.revertLane,
            action: B.action,
            hasEagerState: B.hasEagerState,
            eagerState: B.eagerState,
            next: null,
          }),
            j === null ? ((w = j = V), (x = f)) : (j = j.next = V),
            (pe.lanes |= X),
            (Xn |= X));
        B = B.next;
      } while (B !== null && B !== n);
      if (
        (j === null ? (x = f) : (j.next = w),
        !wt(f, e.memoizedState) && (($e = !0), q && ((a = ta), a !== null)))
      )
        throw a;
      ((e.memoizedState = f),
        (e.baseState = x),
        (e.baseQueue = j),
        (l.lastRenderedState = f));
    }
    return (u === null && (l.lanes = 0), [e.memoizedState, l.dispatch]);
  }
  function hc(e) {
    var n = Fe(),
      a = n.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = e;
    var l = a.dispatch,
      u = a.pending,
      f = n.memoizedState;
    if (u !== null) {
      a.pending = null;
      var x = (u = u.next);
      do ((f = e(f, x.action)), (x = x.next));
      while (x !== u);
      (wt(f, n.memoizedState) || ($e = !0),
        (n.memoizedState = f),
        n.baseQueue === null && (n.baseState = f),
        (a.lastRenderedState = f));
    }
    return [f, l];
  }
  function Hh(e, n, a) {
    var l = pe,
      u = Fe(),
      f = Te;
    if (f) {
      if (a === void 0) throw Error(r(407));
      a = a();
    } else a = n();
    var x = !wt((je || u).memoizedState, a);
    (x && ((u.memoizedState = a), ($e = !0)), (u = u.queue));
    var w = Yh.bind(null, l, u, e);
    if (
      (ls(2048, 8, w, [e]),
      u.getSnapshot !== n || x || (Xe !== null && Xe.memoizedState.tag & 1))
    ) {
      if (
        ((l.flags |= 2048),
        sa(9, Ur(), qh.bind(null, l, u, a, n), null),
        Oe === null)
      )
        throw Error(r(349));
      f || (_n & 124) !== 0 || Gh(l, n, a);
    }
    return a;
  }
  function Gh(e, n, a) {
    ((e.flags |= 16384),
      (e = { getSnapshot: n, value: a }),
      (n = pe.updateQueue),
      n === null
        ? ((n = uc()), (pe.updateQueue = n), (n.stores = [e]))
        : ((a = n.stores), a === null ? (n.stores = [e]) : a.push(e)));
  }
  function qh(e, n, a, l) {
    ((n.value = a), (n.getSnapshot = l), Ih(n) && Xh(e));
  }
  function Yh(e, n, a) {
    return a(function () {
      Ih(n) && Xh(e);
    });
  }
  function Ih(e) {
    var n = e.getSnapshot;
    e = e.value;
    try {
      var a = n();
      return !wt(e, a);
    } catch {
      return !0;
    }
  }
  function Xh(e) {
    var n = Qi(e, 2);
    n !== null && jt(n, e, 2);
  }
  function mc(e) {
    var n = mt();
    if (typeof e == "function") {
      var a = e;
      if (((e = a()), Si)) {
        On(!0);
        try {
          a();
        } finally {
          On(!1);
        }
      }
    }
    return (
      (n.memoizedState = n.baseState = e),
      (n.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pn,
        lastRenderedState: e,
      }),
      n
    );
  }
  function Fh(e, n, a, l) {
    return ((e.baseState = a), fc(e, je, typeof l == "function" ? l : pn));
  }
  function Zx(e, n, a, l, u) {
    if (Gr(e)) throw Error(r(485));
    if (((e = n.action), e !== null)) {
      var f = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (x) {
          f.listeners.push(x);
        },
      };
      (L.T !== null ? a(!0) : (f.isTransition = !1),
        l(f),
        (a = n.pending),
        a === null
          ? ((f.next = n.pending = f), Kh(n, f))
          : ((f.next = a.next), (n.pending = a.next = f)));
    }
  }
  function Kh(e, n) {
    var a = n.action,
      l = n.payload,
      u = e.state;
    if (n.isTransition) {
      var f = L.T,
        x = {};
      L.T = x;
      try {
        var w = a(u, l),
          j = L.S;
        (j !== null && j(x, w), Zh(e, n, w));
      } catch (B) {
        pc(e, n, B);
      } finally {
        L.T = f;
      }
    } else
      try {
        ((f = a(u, l)), Zh(e, n, f));
      } catch (B) {
        pc(e, n, B);
      }
  }
  function Zh(e, n, a) {
    a !== null && typeof a == "object" && typeof a.then == "function"
      ? a.then(
          function (l) {
            Qh(e, n, l);
          },
          function (l) {
            return pc(e, n, l);
          },
        )
      : Qh(e, n, a);
  }
  function Qh(e, n, a) {
    ((n.status = "fulfilled"),
      (n.value = a),
      Wh(n),
      (e.state = a),
      (n = e.pending),
      n !== null &&
        ((a = n.next),
        a === n ? (e.pending = null) : ((a = a.next), (n.next = a), Kh(e, a))));
  }
  function pc(e, n, a) {
    var l = e.pending;
    if (((e.pending = null), l !== null)) {
      l = l.next;
      do ((n.status = "rejected"), (n.reason = a), Wh(n), (n = n.next));
      while (n !== l);
    }
    e.action = null;
  }
  function Wh(e) {
    e = e.listeners;
    for (var n = 0; n < e.length; n++) (0, e[n])();
  }
  function $h(e, n) {
    return n;
  }
  function Jh(e, n) {
    if (Te) {
      var a = Oe.formState;
      if (a !== null) {
        e: {
          var l = pe;
          if (Te) {
            if (_e) {
              t: {
                for (var u = _e, f = Kt; u.nodeType !== 8; ) {
                  if (!f) {
                    u = null;
                    break t;
                  }
                  if (((u = Yt(u.nextSibling)), u === null)) {
                    u = null;
                    break t;
                  }
                }
                ((f = u.data), (u = f === "F!" || f === "F" ? u : null));
              }
              if (u) {
                ((_e = Yt(u.nextSibling)), (l = u.data === "F!"));
                break e;
              }
            }
            yi(l);
          }
          l = !1;
        }
        l && (n = a[0]);
      }
    }
    return (
      (a = mt()),
      (a.memoizedState = a.baseState = n),
      (l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: $h,
        lastRenderedState: n,
      }),
      (a.queue = l),
      (a = ym.bind(null, pe, l)),
      (l.dispatch = a),
      (l = mc(!1)),
      (f = bc.bind(null, pe, !1, l.queue)),
      (l = mt()),
      (u = { state: n, dispatch: null, action: e, pending: null }),
      (l.queue = u),
      (a = Zx.bind(null, pe, u, f, a)),
      (u.dispatch = a),
      (l.memoizedState = e),
      [n, a, !1]
    );
  }
  function em(e) {
    var n = Fe();
    return tm(n, je, e);
  }
  function tm(e, n, a) {
    if (
      ((n = fc(e, n, $h)[0]),
      (e = _r(pn)[0]),
      typeof n == "object" && n !== null && typeof n.then == "function")
    )
      try {
        var l = rs(n);
      } catch (x) {
        throw x === es ? Pr : x;
      }
    else l = n;
    n = Fe();
    var u = n.queue,
      f = u.dispatch;
    return (
      a !== n.memoizedState &&
        ((pe.flags |= 2048), sa(9, Ur(), Qx.bind(null, u, a), null)),
      [l, f, e]
    );
  }
  function Qx(e, n) {
    e.action = n;
  }
  function nm(e) {
    var n = Fe(),
      a = je;
    if (a !== null) return tm(n, a, e);
    (Fe(), (n = n.memoizedState), (a = Fe()));
    var l = a.queue.dispatch;
    return ((a.memoizedState = e), [n, l, !1]);
  }
  function sa(e, n, a, l) {
    return (
      (e = { tag: e, create: a, deps: l, inst: n, next: null }),
      (n = pe.updateQueue),
      n === null && ((n = uc()), (pe.updateQueue = n)),
      (a = n.lastEffect),
      a === null
        ? (n.lastEffect = e.next = e)
        : ((l = a.next), (a.next = e), (e.next = l), (n.lastEffect = e)),
      e
    );
  }
  function Ur() {
    return { destroy: void 0, resource: void 0 };
  }
  function im() {
    return Fe().memoizedState;
  }
  function Hr(e, n, a, l) {
    var u = mt();
    ((l = l === void 0 ? null : l),
      (pe.flags |= e),
      (u.memoizedState = sa(1 | n, Ur(), a, l)));
  }
  function ls(e, n, a, l) {
    var u = Fe();
    l = l === void 0 ? null : l;
    var f = u.memoizedState.inst;
    je !== null && l !== null && sc(l, je.memoizedState.deps)
      ? (u.memoizedState = sa(n, f, a, l))
      : ((pe.flags |= e), (u.memoizedState = sa(1 | n, f, a, l)));
  }
  function am(e, n) {
    Hr(8390656, 8, e, n);
  }
  function sm(e, n) {
    ls(2048, 8, e, n);
  }
  function rm(e, n) {
    return ls(4, 2, e, n);
  }
  function lm(e, n) {
    return ls(4, 4, e, n);
  }
  function om(e, n) {
    if (typeof n == "function") {
      e = e();
      var a = n(e);
      return function () {
        typeof a == "function" ? a() : n(null);
      };
    }
    if (n != null)
      return (
        (e = e()),
        (n.current = e),
        function () {
          n.current = null;
        }
      );
  }
  function cm(e, n, a) {
    ((a = a != null ? a.concat([e]) : null), ls(4, 4, om.bind(null, n, e), a));
  }
  function gc() {}
  function um(e, n) {
    var a = Fe();
    n = n === void 0 ? null : n;
    var l = a.memoizedState;
    return n !== null && sc(n, l[1]) ? l[0] : ((a.memoizedState = [e, n]), e);
  }
  function dm(e, n) {
    var a = Fe();
    n = n === void 0 ? null : n;
    var l = a.memoizedState;
    if (n !== null && sc(n, l[1])) return l[0];
    if (((l = e()), Si)) {
      On(!0);
      try {
        e();
      } finally {
        On(!1);
      }
    }
    return ((a.memoizedState = [l, n]), l);
  }
  function vc(e, n, a) {
    return a === void 0 || (_n & 1073741824) !== 0
      ? (e.memoizedState = n)
      : ((e.memoizedState = a), (e = mp()), (pe.lanes |= e), (Xn |= e), a);
  }
  function fm(e, n, a, l) {
    return wt(a, n)
      ? a
      : na.current !== null
        ? ((e = vc(e, a, l)), wt(e, n) || ($e = !0), e)
        : (_n & 42) === 0
          ? (($e = !0), (e.memoizedState = a))
          : ((e = mp()), (pe.lanes |= e), (Xn |= e), n);
  }
  function hm(e, n, a, l, u) {
    var f = K.p;
    K.p = f !== 0 && 8 > f ? f : 8;
    var x = L.T,
      w = {};
    ((L.T = w), bc(e, !1, n, a));
    try {
      var j = u(),
        B = L.S;
      if (
        (B !== null && B(w, j),
        j !== null && typeof j == "object" && typeof j.then == "function")
      ) {
        var q = Xx(j, l);
        os(e, n, q, At(e));
      } else os(e, n, l, At(e));
    } catch (X) {
      os(e, n, { then: function () {}, status: "rejected", reason: X }, At());
    } finally {
      ((K.p = f), (L.T = x));
    }
  }
  function Wx() {}
  function yc(e, n, a, l) {
    if (e.tag !== 5) throw Error(r(476));
    var u = mm(e).queue;
    hm(
      e,
      u,
      n,
      W,
      a === null
        ? Wx
        : function () {
            return (pm(e), a(l));
          },
    );
  }
  function mm(e) {
    var n = e.memoizedState;
    if (n !== null) return n;
    n = {
      memoizedState: W,
      baseState: W,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pn,
        lastRenderedState: W,
      },
      next: null,
    };
    var a = {};
    return (
      (n.next = {
        memoizedState: a,
        baseState: a,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: pn,
          lastRenderedState: a,
        },
        next: null,
      }),
      (e.memoizedState = n),
      (e = e.alternate),
      e !== null && (e.memoizedState = n),
      n
    );
  }
  function pm(e) {
    var n = mm(e).next.queue;
    os(e, n, {}, At());
  }
  function xc() {
    return rt(As);
  }
  function gm() {
    return Fe().memoizedState;
  }
  function vm() {
    return Fe().memoizedState;
  }
  function $x(e) {
    for (var n = e.return; n !== null; ) {
      switch (n.tag) {
        case 24:
        case 3:
          var a = At();
          e = Bn(a);
          var l = Vn(n, e, a);
          (l !== null && (jt(l, n, a), ns(l, n, a)),
            (n = { cache: Zo() }),
            (e.payload = n));
          return;
      }
      n = n.return;
    }
  }
  function Jx(e, n, a) {
    var l = At();
    ((a = {
      lane: l,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Gr(e)
        ? xm(n, a)
        : ((a = _o(e, n, a, l)), a !== null && (jt(a, e, l), bm(a, n, l))));
  }
  function ym(e, n, a) {
    var l = At();
    os(e, n, a, l);
  }
  function os(e, n, a, l) {
    var u = {
      lane: l,
      revertLane: 0,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Gr(e)) xm(n, u);
    else {
      var f = e.alternate;
      if (
        e.lanes === 0 &&
        (f === null || f.lanes === 0) &&
        ((f = n.lastRenderedReducer), f !== null)
      )
        try {
          var x = n.lastRenderedState,
            w = f(x, a);
          if (((u.hasEagerState = !0), (u.eagerState = w), wt(w, x)))
            return (Er(e, n, u, 0), Oe === null && Mr(), !1);
        } catch {
        } finally {
        }
      if (((a = _o(e, n, u, l)), a !== null))
        return (jt(a, e, l), bm(a, n, l), !0);
    }
    return !1;
  }
  function bc(e, n, a, l) {
    if (
      ((l = {
        lane: 2,
        revertLane: $c(),
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Gr(e))
    ) {
      if (n) throw Error(r(479));
    } else ((n = _o(e, a, l, 2)), n !== null && jt(n, e, 2));
  }
  function Gr(e) {
    var n = e.alternate;
    return e === pe || (n !== null && n === pe);
  }
  function xm(e, n) {
    ia = kr = !0;
    var a = e.pending;
    (a === null ? (n.next = n) : ((n.next = a.next), (a.next = n)),
      (e.pending = n));
  }
  function bm(e, n, a) {
    if ((a & 4194048) !== 0) {
      var l = n.lanes;
      ((l &= e.pendingLanes), (a |= l), (n.lanes = a), Cf(e, a));
    }
  }
  var qr = {
      readContext: rt,
      use: Vr,
      useCallback: Ge,
      useContext: Ge,
      useEffect: Ge,
      useImperativeHandle: Ge,
      useLayoutEffect: Ge,
      useInsertionEffect: Ge,
      useMemo: Ge,
      useReducer: Ge,
      useRef: Ge,
      useState: Ge,
      useDebugValue: Ge,
      useDeferredValue: Ge,
      useTransition: Ge,
      useSyncExternalStore: Ge,
      useId: Ge,
      useHostTransitionStatus: Ge,
      useFormState: Ge,
      useActionState: Ge,
      useOptimistic: Ge,
      useMemoCache: Ge,
      useCacheRefresh: Ge,
    },
    wm = {
      readContext: rt,
      use: Vr,
      useCallback: function (e, n) {
        return ((mt().memoizedState = [e, n === void 0 ? null : n]), e);
      },
      useContext: rt,
      useEffect: am,
      useImperativeHandle: function (e, n, a) {
        ((a = a != null ? a.concat([e]) : null),
          Hr(4194308, 4, om.bind(null, n, e), a));
      },
      useLayoutEffect: function (e, n) {
        return Hr(4194308, 4, e, n);
      },
      useInsertionEffect: function (e, n) {
        Hr(4, 2, e, n);
      },
      useMemo: function (e, n) {
        var a = mt();
        n = n === void 0 ? null : n;
        var l = e();
        if (Si) {
          On(!0);
          try {
            e();
          } finally {
            On(!1);
          }
        }
        return ((a.memoizedState = [l, n]), l);
      },
      useReducer: function (e, n, a) {
        var l = mt();
        if (a !== void 0) {
          var u = a(n);
          if (Si) {
            On(!0);
            try {
              a(n);
            } finally {
              On(!1);
            }
          }
        } else u = n;
        return (
          (l.memoizedState = l.baseState = u),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: u,
          }),
          (l.queue = e),
          (e = e.dispatch = Jx.bind(null, pe, e)),
          [l.memoizedState, e]
        );
      },
      useRef: function (e) {
        var n = mt();
        return ((e = { current: e }), (n.memoizedState = e));
      },
      useState: function (e) {
        e = mc(e);
        var n = e.queue,
          a = ym.bind(null, pe, n);
        return ((n.dispatch = a), [e.memoizedState, a]);
      },
      useDebugValue: gc,
      useDeferredValue: function (e, n) {
        var a = mt();
        return vc(a, e, n);
      },
      useTransition: function () {
        var e = mc(!1);
        return (
          (e = hm.bind(null, pe, e.queue, !0, !1)),
          (mt().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, n, a) {
        var l = pe,
          u = mt();
        if (Te) {
          if (a === void 0) throw Error(r(407));
          a = a();
        } else {
          if (((a = n()), Oe === null)) throw Error(r(349));
          (be & 124) !== 0 || Gh(l, n, a);
        }
        u.memoizedState = a;
        var f = { value: a, getSnapshot: n };
        return (
          (u.queue = f),
          am(Yh.bind(null, l, f, e), [e]),
          (l.flags |= 2048),
          sa(9, Ur(), qh.bind(null, l, f, a, n), null),
          a
        );
      },
      useId: function () {
        var e = mt(),
          n = Oe.identifierPrefix;
        if (Te) {
          var a = fn,
            l = dn;
          ((a = (l & ~(1 << (32 - bt(l) - 1))).toString(32) + a),
            (n = "«" + n + "R" + a),
            (a = Br++),
            0 < a && (n += "H" + a.toString(32)),
            (n += "»"));
        } else ((a = Fx++), (n = "«" + n + "r" + a.toString(32) + "»"));
        return (e.memoizedState = n);
      },
      useHostTransitionStatus: xc,
      useFormState: Jh,
      useActionState: Jh,
      useOptimistic: function (e) {
        var n = mt();
        n.memoizedState = n.baseState = e;
        var a = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (n.queue = a),
          (n = bc.bind(null, pe, !0, a)),
          (a.dispatch = n),
          [e, n]
        );
      },
      useMemoCache: dc,
      useCacheRefresh: function () {
        return (mt().memoizedState = $x.bind(null, pe));
      },
    },
    Sm = {
      readContext: rt,
      use: Vr,
      useCallback: um,
      useContext: rt,
      useEffect: sm,
      useImperativeHandle: cm,
      useInsertionEffect: rm,
      useLayoutEffect: lm,
      useMemo: dm,
      useReducer: _r,
      useRef: im,
      useState: function () {
        return _r(pn);
      },
      useDebugValue: gc,
      useDeferredValue: function (e, n) {
        var a = Fe();
        return fm(a, je.memoizedState, e, n);
      },
      useTransition: function () {
        var e = _r(pn)[0],
          n = Fe().memoizedState;
        return [typeof e == "boolean" ? e : rs(e), n];
      },
      useSyncExternalStore: Hh,
      useId: gm,
      useHostTransitionStatus: xc,
      useFormState: em,
      useActionState: em,
      useOptimistic: function (e, n) {
        var a = Fe();
        return Fh(a, je, e, n);
      },
      useMemoCache: dc,
      useCacheRefresh: vm,
    },
    e2 = {
      readContext: rt,
      use: Vr,
      useCallback: um,
      useContext: rt,
      useEffect: sm,
      useImperativeHandle: cm,
      useInsertionEffect: rm,
      useLayoutEffect: lm,
      useMemo: dm,
      useReducer: hc,
      useRef: im,
      useState: function () {
        return hc(pn);
      },
      useDebugValue: gc,
      useDeferredValue: function (e, n) {
        var a = Fe();
        return je === null ? vc(a, e, n) : fm(a, je.memoizedState, e, n);
      },
      useTransition: function () {
        var e = hc(pn)[0],
          n = Fe().memoizedState;
        return [typeof e == "boolean" ? e : rs(e), n];
      },
      useSyncExternalStore: Hh,
      useId: gm,
      useHostTransitionStatus: xc,
      useFormState: nm,
      useActionState: nm,
      useOptimistic: function (e, n) {
        var a = Fe();
        return je !== null
          ? Fh(a, je, e, n)
          : ((a.baseState = e), [e, a.queue.dispatch]);
      },
      useMemoCache: dc,
      useCacheRefresh: vm,
    },
    ra = null,
    cs = 0;
  function Yr(e) {
    var n = cs;
    return ((cs += 1), ra === null && (ra = []), Ph(ra, e, n));
  }
  function us(e, n) {
    ((n = n.props.ref), (e.ref = n !== void 0 ? n : null));
  }
  function Ir(e, n) {
    throw n.$$typeof === y
      ? Error(r(525))
      : ((e = Object.prototype.toString.call(n)),
        Error(
          r(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(n).join(", ") + "}"
              : e,
          ),
        ));
  }
  function Tm(e) {
    var n = e._init;
    return n(e._payload);
  }
  function Mm(e) {
    function n(P, N) {
      if (e) {
        var k = P.deletions;
        k === null ? ((P.deletions = [N]), (P.flags |= 16)) : k.push(N);
      }
    }
    function a(P, N) {
      if (!e) return null;
      for (; N !== null; ) (n(P, N), (N = N.sibling));
      return null;
    }
    function l(P) {
      for (var N = new Map(); P !== null; )
        (P.key !== null ? N.set(P.key, P) : N.set(P.index, P), (P = P.sibling));
      return N;
    }
    function u(P, N) {
      return ((P = un(P, N)), (P.index = 0), (P.sibling = null), P);
    }
    function f(P, N, k) {
      return (
        (P.index = k),
        e
          ? ((k = P.alternate),
            k !== null
              ? ((k = k.index), k < N ? ((P.flags |= 67108866), N) : k)
              : ((P.flags |= 67108866), N))
          : ((P.flags |= 1048576), N)
      );
    }
    function x(P) {
      return (e && P.alternate === null && (P.flags |= 67108866), P);
    }
    function w(P, N, k, Y) {
      return N === null || N.tag !== 6
        ? ((N = Ho(k, P.mode, Y)), (N.return = P), N)
        : ((N = u(N, k)), (N.return = P), N);
    }
    function j(P, N, k, Y) {
      var ie = k.type;
      return ie === S
        ? q(P, N, k.props.children, Y, k.key)
        : N !== null &&
            (N.elementType === ie ||
              (typeof ie == "object" &&
                ie !== null &&
                ie.$$typeof === H &&
                Tm(ie) === N.type))
          ? ((N = u(N, k.props)), us(N, k), (N.return = P), N)
          : ((N = jr(k.type, k.key, k.props, null, P.mode, Y)),
            us(N, k),
            (N.return = P),
            N);
    }
    function B(P, N, k, Y) {
      return N === null ||
        N.tag !== 4 ||
        N.stateNode.containerInfo !== k.containerInfo ||
        N.stateNode.implementation !== k.implementation
        ? ((N = Go(k, P.mode, Y)), (N.return = P), N)
        : ((N = u(N, k.children || [])), (N.return = P), N);
    }
    function q(P, N, k, Y, ie) {
      return N === null || N.tag !== 7
        ? ((N = mi(k, P.mode, Y, ie)), (N.return = P), N)
        : ((N = u(N, k)), (N.return = P), N);
    }
    function X(P, N, k) {
      if (
        (typeof N == "string" && N !== "") ||
        typeof N == "number" ||
        typeof N == "bigint"
      )
        return ((N = Ho("" + N, P.mode, k)), (N.return = P), N);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case b:
            return (
              (k = jr(N.type, N.key, N.props, null, P.mode, k)),
              us(k, N),
              (k.return = P),
              k
            );
          case T:
            return ((N = Go(N, P.mode, k)), (N.return = P), N);
          case H:
            var Y = N._init;
            return ((N = Y(N._payload)), X(P, N, k));
        }
        if (xe(N) || te(N))
          return ((N = mi(N, P.mode, k, null)), (N.return = P), N);
        if (typeof N.then == "function") return X(P, Yr(N), k);
        if (N.$$typeof === R) return X(P, Dr(P, N), k);
        Ir(P, N);
      }
      return null;
    }
    function V(P, N, k, Y) {
      var ie = N !== null ? N.key : null;
      if (
        (typeof k == "string" && k !== "") ||
        typeof k == "number" ||
        typeof k == "bigint"
      )
        return ie !== null ? null : w(P, N, "" + k, Y);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case b:
            return k.key === ie ? j(P, N, k, Y) : null;
          case T:
            return k.key === ie ? B(P, N, k, Y) : null;
          case H:
            return ((ie = k._init), (k = ie(k._payload)), V(P, N, k, Y));
        }
        if (xe(k) || te(k)) return ie !== null ? null : q(P, N, k, Y, null);
        if (typeof k.then == "function") return V(P, N, Yr(k), Y);
        if (k.$$typeof === R) return V(P, N, Dr(P, k), Y);
        Ir(P, k);
      }
      return null;
    }
    function _(P, N, k, Y, ie) {
      if (
        (typeof Y == "string" && Y !== "") ||
        typeof Y == "number" ||
        typeof Y == "bigint"
      )
        return ((P = P.get(k) || null), w(N, P, "" + Y, ie));
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case b:
            return (
              (P = P.get(Y.key === null ? k : Y.key) || null),
              j(N, P, Y, ie)
            );
          case T:
            return (
              (P = P.get(Y.key === null ? k : Y.key) || null),
              B(N, P, Y, ie)
            );
          case H:
            var ge = Y._init;
            return ((Y = ge(Y._payload)), _(P, N, k, Y, ie));
        }
        if (xe(Y) || te(Y))
          return ((P = P.get(k) || null), q(N, P, Y, ie, null));
        if (typeof Y.then == "function") return _(P, N, k, Yr(Y), ie);
        if (Y.$$typeof === R) return _(P, N, k, Dr(N, Y), ie);
        Ir(N, Y);
      }
      return null;
    }
    function ce(P, N, k, Y) {
      for (
        var ie = null, ge = null, se = N, le = (N = 0), et = null;
        se !== null && le < k.length;
        le++
      ) {
        se.index > le ? ((et = se), (se = null)) : (et = se.sibling);
        var Se = V(P, se, k[le], Y);
        if (Se === null) {
          se === null && (se = et);
          break;
        }
        (e && se && Se.alternate === null && n(P, se),
          (N = f(Se, N, le)),
          ge === null ? (ie = Se) : (ge.sibling = Se),
          (ge = Se),
          (se = et));
      }
      if (le === k.length) return (a(P, se), Te && gi(P, le), ie);
      if (se === null) {
        for (; le < k.length; le++)
          ((se = X(P, k[le], Y)),
            se !== null &&
              ((N = f(se, N, le)),
              ge === null ? (ie = se) : (ge.sibling = se),
              (ge = se)));
        return (Te && gi(P, le), ie);
      }
      for (se = l(se); le < k.length; le++)
        ((et = _(se, P, le, k[le], Y)),
          et !== null &&
            (e &&
              et.alternate !== null &&
              se.delete(et.key === null ? le : et.key),
            (N = f(et, N, le)),
            ge === null ? (ie = et) : (ge.sibling = et),
            (ge = et)));
      return (
        e &&
          se.forEach(function (ti) {
            return n(P, ti);
          }),
        Te && gi(P, le),
        ie
      );
    }
    function re(P, N, k, Y) {
      if (k == null) throw Error(r(151));
      for (
        var ie = null,
          ge = null,
          se = N,
          le = (N = 0),
          et = null,
          Se = k.next();
        se !== null && !Se.done;
        le++, Se = k.next()
      ) {
        se.index > le ? ((et = se), (se = null)) : (et = se.sibling);
        var ti = V(P, se, Se.value, Y);
        if (ti === null) {
          se === null && (se = et);
          break;
        }
        (e && se && ti.alternate === null && n(P, se),
          (N = f(ti, N, le)),
          ge === null ? (ie = ti) : (ge.sibling = ti),
          (ge = ti),
          (se = et));
      }
      if (Se.done) return (a(P, se), Te && gi(P, le), ie);
      if (se === null) {
        for (; !Se.done; le++, Se = k.next())
          ((Se = X(P, Se.value, Y)),
            Se !== null &&
              ((N = f(Se, N, le)),
              ge === null ? (ie = Se) : (ge.sibling = Se),
              (ge = Se)));
        return (Te && gi(P, le), ie);
      }
      for (se = l(se); !Se.done; le++, Se = k.next())
        ((Se = _(se, P, le, Se.value, Y)),
          Se !== null &&
            (e &&
              Se.alternate !== null &&
              se.delete(Se.key === null ? le : Se.key),
            (N = f(Se, N, le)),
            ge === null ? (ie = Se) : (ge.sibling = Se),
            (ge = Se)));
      return (
        e &&
          se.forEach(function (tb) {
            return n(P, tb);
          }),
        Te && gi(P, le),
        ie
      );
    }
    function Ne(P, N, k, Y) {
      if (
        (typeof k == "object" &&
          k !== null &&
          k.type === S &&
          k.key === null &&
          (k = k.props.children),
        typeof k == "object" && k !== null)
      ) {
        switch (k.$$typeof) {
          case b:
            e: {
              for (var ie = k.key; N !== null; ) {
                if (N.key === ie) {
                  if (((ie = k.type), ie === S)) {
                    if (N.tag === 7) {
                      (a(P, N.sibling),
                        (Y = u(N, k.props.children)),
                        (Y.return = P),
                        (P = Y));
                      break e;
                    }
                  } else if (
                    N.elementType === ie ||
                    (typeof ie == "object" &&
                      ie !== null &&
                      ie.$$typeof === H &&
                      Tm(ie) === N.type)
                  ) {
                    (a(P, N.sibling),
                      (Y = u(N, k.props)),
                      us(Y, k),
                      (Y.return = P),
                      (P = Y));
                    break e;
                  }
                  a(P, N);
                  break;
                } else n(P, N);
                N = N.sibling;
              }
              k.type === S
                ? ((Y = mi(k.props.children, P.mode, Y, k.key)),
                  (Y.return = P),
                  (P = Y))
                : ((Y = jr(k.type, k.key, k.props, null, P.mode, Y)),
                  us(Y, k),
                  (Y.return = P),
                  (P = Y));
            }
            return x(P);
          case T:
            e: {
              for (ie = k.key; N !== null; ) {
                if (N.key === ie)
                  if (
                    N.tag === 4 &&
                    N.stateNode.containerInfo === k.containerInfo &&
                    N.stateNode.implementation === k.implementation
                  ) {
                    (a(P, N.sibling),
                      (Y = u(N, k.children || [])),
                      (Y.return = P),
                      (P = Y));
                    break e;
                  } else {
                    a(P, N);
                    break;
                  }
                else n(P, N);
                N = N.sibling;
              }
              ((Y = Go(k, P.mode, Y)), (Y.return = P), (P = Y));
            }
            return x(P);
          case H:
            return ((ie = k._init), (k = ie(k._payload)), Ne(P, N, k, Y));
        }
        if (xe(k)) return ce(P, N, k, Y);
        if (te(k)) {
          if (((ie = te(k)), typeof ie != "function")) throw Error(r(150));
          return ((k = ie.call(k)), re(P, N, k, Y));
        }
        if (typeof k.then == "function") return Ne(P, N, Yr(k), Y);
        if (k.$$typeof === R) return Ne(P, N, Dr(P, k), Y);
        Ir(P, k);
      }
      return (typeof k == "string" && k !== "") ||
        typeof k == "number" ||
        typeof k == "bigint"
        ? ((k = "" + k),
          N !== null && N.tag === 6
            ? (a(P, N.sibling), (Y = u(N, k)), (Y.return = P), (P = Y))
            : (a(P, N), (Y = Ho(k, P.mode, Y)), (Y.return = P), (P = Y)),
          x(P))
        : a(P, N);
    }
    return function (P, N, k, Y) {
      try {
        cs = 0;
        var ie = Ne(P, N, k, Y);
        return ((ra = null), ie);
      } catch (se) {
        if (se === es || se === Pr) throw se;
        var ge = St(29, se, null, P.mode);
        return ((ge.lanes = Y), (ge.return = P), ge);
      } finally {
      }
    };
  }
  var la = Mm(!0),
    Em = Mm(!1),
    Lt = G(null),
    Zt = null;
  function Un(e) {
    var n = e.alternate;
    (J(Qe, Qe.current & 1),
      J(Lt, e),
      Zt === null &&
        (n === null || na.current !== null || n.memoizedState !== null) &&
        (Zt = e));
  }
  function Am(e) {
    if (e.tag === 22) {
      if ((J(Qe, Qe.current), J(Lt, e), Zt === null)) {
        var n = e.alternate;
        n !== null && n.memoizedState !== null && (Zt = e);
      }
    } else Hn();
  }
  function Hn() {
    (J(Qe, Qe.current), J(Lt, Lt.current));
  }
  function gn(e) {
    (ee(Lt), Zt === e && (Zt = null), ee(Qe));
  }
  var Qe = G(0);
  function Xr(e) {
    for (var n = e; n !== null; ) {
      if (n.tag === 13) {
        var a = n.memoizedState;
        if (
          a !== null &&
          ((a = a.dehydrated), a === null || a.data === "$?" || uu(a))
        )
          return n;
      } else if (n.tag === 19 && n.memoizedProps.revealOrder !== void 0) {
        if ((n.flags & 128) !== 0) return n;
      } else if (n.child !== null) {
        ((n.child.return = n), (n = n.child));
        continue;
      }
      if (n === e) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === e) return null;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
    return null;
  }
  function wc(e, n, a, l) {
    ((n = e.memoizedState),
      (a = a(l, n)),
      (a = a == null ? n : v({}, n, a)),
      (e.memoizedState = a),
      e.lanes === 0 && (e.updateQueue.baseState = a));
  }
  var Sc = {
    enqueueSetState: function (e, n, a) {
      e = e._reactInternals;
      var l = At(),
        u = Bn(l);
      ((u.payload = n),
        a != null && (u.callback = a),
        (n = Vn(e, u, l)),
        n !== null && (jt(n, e, l), ns(n, e, l)));
    },
    enqueueReplaceState: function (e, n, a) {
      e = e._reactInternals;
      var l = At(),
        u = Bn(l);
      ((u.tag = 1),
        (u.payload = n),
        a != null && (u.callback = a),
        (n = Vn(e, u, l)),
        n !== null && (jt(n, e, l), ns(n, e, l)));
    },
    enqueueForceUpdate: function (e, n) {
      e = e._reactInternals;
      var a = At(),
        l = Bn(a);
      ((l.tag = 2),
        n != null && (l.callback = n),
        (n = Vn(e, l, a)),
        n !== null && (jt(n, e, a), ns(n, e, a)));
    },
  };
  function jm(e, n, a, l, u, f, x) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(l, f, x)
        : n.prototype && n.prototype.isPureReactComponent
          ? !Xa(a, l) || !Xa(u, f)
          : !0
    );
  }
  function Cm(e, n, a, l) {
    ((e = n.state),
      typeof n.componentWillReceiveProps == "function" &&
        n.componentWillReceiveProps(a, l),
      typeof n.UNSAFE_componentWillReceiveProps == "function" &&
        n.UNSAFE_componentWillReceiveProps(a, l),
      n.state !== e && Sc.enqueueReplaceState(n, n.state, null));
  }
  function Ti(e, n) {
    var a = n;
    if ("ref" in n) {
      a = {};
      for (var l in n) l !== "ref" && (a[l] = n[l]);
    }
    if ((e = e.defaultProps)) {
      a === n && (a = v({}, a));
      for (var u in e) a[u] === void 0 && (a[u] = e[u]);
    }
    return a;
  }
  var Fr =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var n = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof e == "object" &&
                e !== null &&
                typeof e.message == "string"
                  ? String(e.message)
                  : String(e),
              error: e,
            });
            if (!window.dispatchEvent(n)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", e);
            return;
          }
          console.error(e);
        };
  function Nm(e) {
    Fr(e);
  }
  function Rm(e) {
    console.error(e);
  }
  function Dm(e) {
    Fr(e);
  }
  function Kr(e, n) {
    try {
      var a = e.onUncaughtError;
      a(n.value, { componentStack: n.stack });
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  function Om(e, n, a) {
    try {
      var l = e.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: n.tag === 1 ? n.stateNode : null,
      });
    } catch (u) {
      setTimeout(function () {
        throw u;
      });
    }
  }
  function Tc(e, n, a) {
    return (
      (a = Bn(a)),
      (a.tag = 3),
      (a.payload = { element: null }),
      (a.callback = function () {
        Kr(e, n);
      }),
      a
    );
  }
  function Pm(e) {
    return ((e = Bn(e)), (e.tag = 3), e);
  }
  function zm(e, n, a, l) {
    var u = a.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var f = l.value;
      ((e.payload = function () {
        return u(f);
      }),
        (e.callback = function () {
          Om(n, a, l);
        }));
    }
    var x = a.stateNode;
    x !== null &&
      typeof x.componentDidCatch == "function" &&
      (e.callback = function () {
        (Om(n, a, l),
          typeof u != "function" &&
            (Fn === null ? (Fn = new Set([this])) : Fn.add(this)));
        var w = l.stack;
        this.componentDidCatch(l.value, {
          componentStack: w !== null ? w : "",
        });
      });
  }
  function t2(e, n, a, l, u) {
    if (
      ((a.flags |= 32768),
      l !== null && typeof l == "object" && typeof l.then == "function")
    ) {
      if (
        ((n = a.alternate),
        n !== null && Wa(n, a, u, !0),
        (a = Lt.current),
        a !== null)
      ) {
        switch (a.tag) {
          case 13:
            return (
              Zt === null ? Fc() : a.alternate === null && Ue === 0 && (Ue = 3),
              (a.flags &= -257),
              (a.flags |= 65536),
              (a.lanes = u),
              l === $o
                ? (a.flags |= 16384)
                : ((n = a.updateQueue),
                  n === null ? (a.updateQueue = new Set([l])) : n.add(l),
                  Zc(e, l, u)),
              !1
            );
          case 22:
            return (
              (a.flags |= 65536),
              l === $o
                ? (a.flags |= 16384)
                : ((n = a.updateQueue),
                  n === null
                    ? ((n = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([l]),
                      }),
                      (a.updateQueue = n))
                    : ((a = n.retryQueue),
                      a === null ? (n.retryQueue = new Set([l])) : a.add(l)),
                  Zc(e, l, u)),
              !1
            );
        }
        throw Error(r(435, a.tag));
      }
      return (Zc(e, l, u), Fc(), !1);
    }
    if (Te)
      return (
        (n = Lt.current),
        n !== null
          ? ((n.flags & 65536) === 0 && (n.flags |= 256),
            (n.flags |= 65536),
            (n.lanes = u),
            l !== Io && ((e = Error(r(422), { cause: l })), Qa(Dt(e, a))))
          : (l !== Io && ((n = Error(r(423), { cause: l })), Qa(Dt(n, a))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (u &= -u),
            (e.lanes |= u),
            (l = Dt(l, a)),
            (u = Tc(e.stateNode, l, u)),
            tc(e, u),
            Ue !== 4 && (Ue = 2)),
        !1
      );
    var f = Error(r(520), { cause: l });
    if (
      ((f = Dt(f, a)),
      vs === null ? (vs = [f]) : vs.push(f),
      Ue !== 4 && (Ue = 2),
      n === null)
    )
      return !0;
    ((l = Dt(l, a)), (a = n));
    do {
      switch (a.tag) {
        case 3:
          return (
            (a.flags |= 65536),
            (e = u & -u),
            (a.lanes |= e),
            (e = Tc(a.stateNode, l, e)),
            tc(a, e),
            !1
          );
        case 1:
          if (
            ((n = a.type),
            (f = a.stateNode),
            (a.flags & 128) === 0 &&
              (typeof n.getDerivedStateFromError == "function" ||
                (f !== null &&
                  typeof f.componentDidCatch == "function" &&
                  (Fn === null || !Fn.has(f)))))
          )
            return (
              (a.flags |= 65536),
              (u &= -u),
              (a.lanes |= u),
              (u = Pm(u)),
              zm(u, e, a, l),
              tc(a, u),
              !1
            );
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var Lm = Error(r(461)),
    $e = !1;
  function tt(e, n, a, l) {
    n.child = e === null ? Em(n, null, a, l) : la(n, e.child, a, l);
  }
  function km(e, n, a, l, u) {
    a = a.render;
    var f = n.ref;
    if ("ref" in l) {
      var x = {};
      for (var w in l) w !== "ref" && (x[w] = l[w]);
    } else x = l;
    return (
      bi(n),
      (l = rc(e, n, a, x, f, u)),
      (w = lc()),
      e !== null && !$e
        ? (oc(e, n, u), vn(e, n, u))
        : (Te && w && qo(n), (n.flags |= 1), tt(e, n, l, u), n.child)
    );
  }
  function Bm(e, n, a, l, u) {
    if (e === null) {
      var f = a.type;
      return typeof f == "function" &&
        !Uo(f) &&
        f.defaultProps === void 0 &&
        a.compare === null
        ? ((n.tag = 15), (n.type = f), Vm(e, n, f, l, u))
        : ((e = jr(a.type, null, l, n, n.mode, u)),
          (e.ref = n.ref),
          (e.return = n),
          (n.child = e));
    }
    if (((f = e.child), !Dc(e, u))) {
      var x = f.memoizedProps;
      if (
        ((a = a.compare), (a = a !== null ? a : Xa), a(x, l) && e.ref === n.ref)
      )
        return vn(e, n, u);
    }
    return (
      (n.flags |= 1),
      (e = un(f, l)),
      (e.ref = n.ref),
      (e.return = n),
      (n.child = e)
    );
  }
  function Vm(e, n, a, l, u) {
    if (e !== null) {
      var f = e.memoizedProps;
      if (Xa(f, l) && e.ref === n.ref)
        if ((($e = !1), (n.pendingProps = l = f), Dc(e, u)))
          (e.flags & 131072) !== 0 && ($e = !0);
        else return ((n.lanes = e.lanes), vn(e, n, u));
    }
    return Mc(e, n, a, l, u);
  }
  function _m(e, n, a) {
    var l = n.pendingProps,
      u = l.children,
      f = e !== null ? e.memoizedState : null;
    if (l.mode === "hidden") {
      if ((n.flags & 128) !== 0) {
        if (((l = f !== null ? f.baseLanes | a : a), e !== null)) {
          for (u = n.child = e.child, f = 0; u !== null; )
            ((f = f | u.lanes | u.childLanes), (u = u.sibling));
          n.childLanes = f & ~l;
        } else ((n.childLanes = 0), (n.child = null));
        return Um(e, n, l, a);
      }
      if ((a & 536870912) !== 0)
        ((n.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && Or(n, f !== null ? f.cachePool : null),
          f !== null ? Vh(n, f) : ic(),
          Am(n));
      else
        return (
          (n.lanes = n.childLanes = 536870912),
          Um(e, n, f !== null ? f.baseLanes | a : a, a)
        );
    } else
      f !== null
        ? (Or(n, f.cachePool), Vh(n, f), Hn(), (n.memoizedState = null))
        : (e !== null && Or(n, null), ic(), Hn());
    return (tt(e, n, u, a), n.child);
  }
  function Um(e, n, a, l) {
    var u = Wo();
    return (
      (u = u === null ? null : { parent: Ze._currentValue, pool: u }),
      (n.memoizedState = { baseLanes: a, cachePool: u }),
      e !== null && Or(n, null),
      ic(),
      Am(n),
      e !== null && Wa(e, n, l, !0),
      null
    );
  }
  function Zr(e, n) {
    var a = n.ref;
    if (a === null) e !== null && e.ref !== null && (n.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object") throw Error(r(284));
      (e === null || e.ref !== a) && (n.flags |= 4194816);
    }
  }
  function Mc(e, n, a, l, u) {
    return (
      bi(n),
      (a = rc(e, n, a, l, void 0, u)),
      (l = lc()),
      e !== null && !$e
        ? (oc(e, n, u), vn(e, n, u))
        : (Te && l && qo(n), (n.flags |= 1), tt(e, n, a, u), n.child)
    );
  }
  function Hm(e, n, a, l, u, f) {
    return (
      bi(n),
      (n.updateQueue = null),
      (a = Uh(n, l, a, u)),
      _h(e),
      (l = lc()),
      e !== null && !$e
        ? (oc(e, n, f), vn(e, n, f))
        : (Te && l && qo(n), (n.flags |= 1), tt(e, n, a, f), n.child)
    );
  }
  function Gm(e, n, a, l, u) {
    if ((bi(n), n.stateNode === null)) {
      var f = Wi,
        x = a.contextType;
      (typeof x == "object" && x !== null && (f = rt(x)),
        (f = new a(l, f)),
        (n.memoizedState =
          f.state !== null && f.state !== void 0 ? f.state : null),
        (f.updater = Sc),
        (n.stateNode = f),
        (f._reactInternals = n),
        (f = n.stateNode),
        (f.props = l),
        (f.state = n.memoizedState),
        (f.refs = {}),
        Jo(n),
        (x = a.contextType),
        (f.context = typeof x == "object" && x !== null ? rt(x) : Wi),
        (f.state = n.memoizedState),
        (x = a.getDerivedStateFromProps),
        typeof x == "function" && (wc(n, a, x, l), (f.state = n.memoizedState)),
        typeof a.getDerivedStateFromProps == "function" ||
          typeof f.getSnapshotBeforeUpdate == "function" ||
          (typeof f.UNSAFE_componentWillMount != "function" &&
            typeof f.componentWillMount != "function") ||
          ((x = f.state),
          typeof f.componentWillMount == "function" && f.componentWillMount(),
          typeof f.UNSAFE_componentWillMount == "function" &&
            f.UNSAFE_componentWillMount(),
          x !== f.state && Sc.enqueueReplaceState(f, f.state, null),
          as(n, l, f, u),
          is(),
          (f.state = n.memoizedState)),
        typeof f.componentDidMount == "function" && (n.flags |= 4194308),
        (l = !0));
    } else if (e === null) {
      f = n.stateNode;
      var w = n.memoizedProps,
        j = Ti(a, w);
      f.props = j;
      var B = f.context,
        q = a.contextType;
      ((x = Wi), typeof q == "object" && q !== null && (x = rt(q)));
      var X = a.getDerivedStateFromProps;
      ((q =
        typeof X == "function" ||
        typeof f.getSnapshotBeforeUpdate == "function"),
        (w = n.pendingProps !== w),
        q ||
          (typeof f.UNSAFE_componentWillReceiveProps != "function" &&
            typeof f.componentWillReceiveProps != "function") ||
          ((w || B !== x) && Cm(n, f, l, x)),
        (kn = !1));
      var V = n.memoizedState;
      ((f.state = V),
        as(n, l, f, u),
        is(),
        (B = n.memoizedState),
        w || V !== B || kn
          ? (typeof X == "function" && (wc(n, a, X, l), (B = n.memoizedState)),
            (j = kn || jm(n, a, j, l, V, B, x))
              ? (q ||
                  (typeof f.UNSAFE_componentWillMount != "function" &&
                    typeof f.componentWillMount != "function") ||
                  (typeof f.componentWillMount == "function" &&
                    f.componentWillMount(),
                  typeof f.UNSAFE_componentWillMount == "function" &&
                    f.UNSAFE_componentWillMount()),
                typeof f.componentDidMount == "function" &&
                  (n.flags |= 4194308))
              : (typeof f.componentDidMount == "function" &&
                  (n.flags |= 4194308),
                (n.memoizedProps = l),
                (n.memoizedState = B)),
            (f.props = l),
            (f.state = B),
            (f.context = x),
            (l = j))
          : (typeof f.componentDidMount == "function" && (n.flags |= 4194308),
            (l = !1)));
    } else {
      ((f = n.stateNode),
        ec(e, n),
        (x = n.memoizedProps),
        (q = Ti(a, x)),
        (f.props = q),
        (X = n.pendingProps),
        (V = f.context),
        (B = a.contextType),
        (j = Wi),
        typeof B == "object" && B !== null && (j = rt(B)),
        (w = a.getDerivedStateFromProps),
        (B =
          typeof w == "function" ||
          typeof f.getSnapshotBeforeUpdate == "function") ||
          (typeof f.UNSAFE_componentWillReceiveProps != "function" &&
            typeof f.componentWillReceiveProps != "function") ||
          ((x !== X || V !== j) && Cm(n, f, l, j)),
        (kn = !1),
        (V = n.memoizedState),
        (f.state = V),
        as(n, l, f, u),
        is());
      var _ = n.memoizedState;
      x !== X ||
      V !== _ ||
      kn ||
      (e !== null && e.dependencies !== null && Rr(e.dependencies))
        ? (typeof w == "function" && (wc(n, a, w, l), (_ = n.memoizedState)),
          (q =
            kn ||
            jm(n, a, q, l, V, _, j) ||
            (e !== null && e.dependencies !== null && Rr(e.dependencies)))
            ? (B ||
                (typeof f.UNSAFE_componentWillUpdate != "function" &&
                  typeof f.componentWillUpdate != "function") ||
                (typeof f.componentWillUpdate == "function" &&
                  f.componentWillUpdate(l, _, j),
                typeof f.UNSAFE_componentWillUpdate == "function" &&
                  f.UNSAFE_componentWillUpdate(l, _, j)),
              typeof f.componentDidUpdate == "function" && (n.flags |= 4),
              typeof f.getSnapshotBeforeUpdate == "function" &&
                (n.flags |= 1024))
            : (typeof f.componentDidUpdate != "function" ||
                (x === e.memoizedProps && V === e.memoizedState) ||
                (n.flags |= 4),
              typeof f.getSnapshotBeforeUpdate != "function" ||
                (x === e.memoizedProps && V === e.memoizedState) ||
                (n.flags |= 1024),
              (n.memoizedProps = l),
              (n.memoizedState = _)),
          (f.props = l),
          (f.state = _),
          (f.context = j),
          (l = q))
        : (typeof f.componentDidUpdate != "function" ||
            (x === e.memoizedProps && V === e.memoizedState) ||
            (n.flags |= 4),
          typeof f.getSnapshotBeforeUpdate != "function" ||
            (x === e.memoizedProps && V === e.memoizedState) ||
            (n.flags |= 1024),
          (l = !1));
    }
    return (
      (f = l),
      Zr(e, n),
      (l = (n.flags & 128) !== 0),
      f || l
        ? ((f = n.stateNode),
          (a =
            l && typeof a.getDerivedStateFromError != "function"
              ? null
              : f.render()),
          (n.flags |= 1),
          e !== null && l
            ? ((n.child = la(n, e.child, null, u)),
              (n.child = la(n, null, a, u)))
            : tt(e, n, a, u),
          (n.memoizedState = f.state),
          (e = n.child))
        : (e = vn(e, n, u)),
      e
    );
  }
  function qm(e, n, a, l) {
    return (Za(), (n.flags |= 256), tt(e, n, a, l), n.child);
  }
  var Ec = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Ac(e) {
    return { baseLanes: e, cachePool: Rh() };
  }
  function jc(e, n, a) {
    return ((e = e !== null ? e.childLanes & ~a : 0), n && (e |= kt), e);
  }
  function Ym(e, n, a) {
    var l = n.pendingProps,
      u = !1,
      f = (n.flags & 128) !== 0,
      x;
    if (
      ((x = f) ||
        (x =
          e !== null && e.memoizedState === null ? !1 : (Qe.current & 2) !== 0),
      x && ((u = !0), (n.flags &= -129)),
      (x = (n.flags & 32) !== 0),
      (n.flags &= -33),
      e === null)
    ) {
      if (Te) {
        if ((u ? Un(n) : Hn(), Te)) {
          var w = _e,
            j;
          if ((j = w)) {
            e: {
              for (j = w, w = Kt; j.nodeType !== 8; ) {
                if (!w) {
                  w = null;
                  break e;
                }
                if (((j = Yt(j.nextSibling)), j === null)) {
                  w = null;
                  break e;
                }
              }
              w = j;
            }
            w !== null
              ? ((n.memoizedState = {
                  dehydrated: w,
                  treeContext: pi !== null ? { id: dn, overflow: fn } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (j = St(18, null, null, 0)),
                (j.stateNode = w),
                (j.return = n),
                (n.child = j),
                (ct = n),
                (_e = null),
                (j = !0))
              : (j = !1);
          }
          j || yi(n);
        }
        if (
          ((w = n.memoizedState),
          w !== null && ((w = w.dehydrated), w !== null))
        )
          return (uu(w) ? (n.lanes = 32) : (n.lanes = 536870912), null);
        gn(n);
      }
      return (
        (w = l.children),
        (l = l.fallback),
        u
          ? (Hn(),
            (u = n.mode),
            (w = Qr({ mode: "hidden", children: w }, u)),
            (l = mi(l, u, a, null)),
            (w.return = n),
            (l.return = n),
            (w.sibling = l),
            (n.child = w),
            (u = n.child),
            (u.memoizedState = Ac(a)),
            (u.childLanes = jc(e, x, a)),
            (n.memoizedState = Ec),
            l)
          : (Un(n), Cc(n, w))
      );
    }
    if (
      ((j = e.memoizedState), j !== null && ((w = j.dehydrated), w !== null))
    ) {
      if (f)
        n.flags & 256
          ? (Un(n), (n.flags &= -257), (n = Nc(e, n, a)))
          : n.memoizedState !== null
            ? (Hn(), (n.child = e.child), (n.flags |= 128), (n = null))
            : (Hn(),
              (u = l.fallback),
              (w = n.mode),
              (l = Qr({ mode: "visible", children: l.children }, w)),
              (u = mi(u, w, a, null)),
              (u.flags |= 2),
              (l.return = n),
              (u.return = n),
              (l.sibling = u),
              (n.child = l),
              la(n, e.child, null, a),
              (l = n.child),
              (l.memoizedState = Ac(a)),
              (l.childLanes = jc(e, x, a)),
              (n.memoizedState = Ec),
              (n = u));
      else if ((Un(n), uu(w))) {
        if (((x = w.nextSibling && w.nextSibling.dataset), x)) var B = x.dgst;
        ((x = B),
          (l = Error(r(419))),
          (l.stack = ""),
          (l.digest = x),
          Qa({ value: l, source: null, stack: null }),
          (n = Nc(e, n, a)));
      } else if (
        ($e || Wa(e, n, a, !1), (x = (a & e.childLanes) !== 0), $e || x)
      ) {
        if (
          ((x = Oe),
          x !== null &&
            ((l = a & -a),
            (l = (l & 42) !== 0 ? 1 : uo(l)),
            (l = (l & (x.suspendedLanes | a)) !== 0 ? 0 : l),
            l !== 0 && l !== j.retryLane))
        )
          throw ((j.retryLane = l), Qi(e, l), jt(x, e, l), Lm);
        (w.data === "$?" || Fc(), (n = Nc(e, n, a)));
      } else
        w.data === "$?"
          ? ((n.flags |= 192), (n.child = e.child), (n = null))
          : ((e = j.treeContext),
            (_e = Yt(w.nextSibling)),
            (ct = n),
            (Te = !0),
            (vi = null),
            (Kt = !1),
            e !== null &&
              ((Pt[zt++] = dn),
              (Pt[zt++] = fn),
              (Pt[zt++] = pi),
              (dn = e.id),
              (fn = e.overflow),
              (pi = n)),
            (n = Cc(n, l.children)),
            (n.flags |= 4096));
      return n;
    }
    return u
      ? (Hn(),
        (u = l.fallback),
        (w = n.mode),
        (j = e.child),
        (B = j.sibling),
        (l = un(j, { mode: "hidden", children: l.children })),
        (l.subtreeFlags = j.subtreeFlags & 65011712),
        B !== null ? (u = un(B, u)) : ((u = mi(u, w, a, null)), (u.flags |= 2)),
        (u.return = n),
        (l.return = n),
        (l.sibling = u),
        (n.child = l),
        (l = u),
        (u = n.child),
        (w = e.child.memoizedState),
        w === null
          ? (w = Ac(a))
          : ((j = w.cachePool),
            j !== null
              ? ((B = Ze._currentValue),
                (j = j.parent !== B ? { parent: B, pool: B } : j))
              : (j = Rh()),
            (w = { baseLanes: w.baseLanes | a, cachePool: j })),
        (u.memoizedState = w),
        (u.childLanes = jc(e, x, a)),
        (n.memoizedState = Ec),
        l)
      : (Un(n),
        (a = e.child),
        (e = a.sibling),
        (a = un(a, { mode: "visible", children: l.children })),
        (a.return = n),
        (a.sibling = null),
        e !== null &&
          ((x = n.deletions),
          x === null ? ((n.deletions = [e]), (n.flags |= 16)) : x.push(e)),
        (n.child = a),
        (n.memoizedState = null),
        a);
  }
  function Cc(e, n) {
    return (
      (n = Qr({ mode: "visible", children: n }, e.mode)),
      (n.return = e),
      (e.child = n)
    );
  }
  function Qr(e, n) {
    return (
      (e = St(22, e, null, n)),
      (e.lanes = 0),
      (e.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null,
      }),
      e
    );
  }
  function Nc(e, n, a) {
    return (
      la(n, e.child, null, a),
      (e = Cc(n, n.pendingProps.children)),
      (e.flags |= 2),
      (n.memoizedState = null),
      e
    );
  }
  function Im(e, n, a) {
    e.lanes |= n;
    var l = e.alternate;
    (l !== null && (l.lanes |= n), Fo(e.return, n, a));
  }
  function Rc(e, n, a, l, u) {
    var f = e.memoizedState;
    f === null
      ? (e.memoizedState = {
          isBackwards: n,
          rendering: null,
          renderingStartTime: 0,
          last: l,
          tail: a,
          tailMode: u,
        })
      : ((f.isBackwards = n),
        (f.rendering = null),
        (f.renderingStartTime = 0),
        (f.last = l),
        (f.tail = a),
        (f.tailMode = u));
  }
  function Xm(e, n, a) {
    var l = n.pendingProps,
      u = l.revealOrder,
      f = l.tail;
    if ((tt(e, n, l.children, a), (l = Qe.current), (l & 2) !== 0))
      ((l = (l & 1) | 2), (n.flags |= 128));
    else {
      if (e !== null && (e.flags & 128) !== 0)
        e: for (e = n.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && Im(e, a, n);
          else if (e.tag === 19) Im(e, a, n);
          else if (e.child !== null) {
            ((e.child.return = e), (e = e.child));
            continue;
          }
          if (e === n) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === n) break e;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      l &= 1;
    }
    switch ((J(Qe, l), u)) {
      case "forwards":
        for (a = n.child, u = null; a !== null; )
          ((e = a.alternate),
            e !== null && Xr(e) === null && (u = a),
            (a = a.sibling));
        ((a = u),
          a === null
            ? ((u = n.child), (n.child = null))
            : ((u = a.sibling), (a.sibling = null)),
          Rc(n, !1, u, a, f));
        break;
      case "backwards":
        for (a = null, u = n.child, n.child = null; u !== null; ) {
          if (((e = u.alternate), e !== null && Xr(e) === null)) {
            n.child = u;
            break;
          }
          ((e = u.sibling), (u.sibling = a), (a = u), (u = e));
        }
        Rc(n, !0, a, null, f);
        break;
      case "together":
        Rc(n, !1, null, null, void 0);
        break;
      default:
        n.memoizedState = null;
    }
    return n.child;
  }
  function vn(e, n, a) {
    if (
      (e !== null && (n.dependencies = e.dependencies),
      (Xn |= n.lanes),
      (a & n.childLanes) === 0)
    )
      if (e !== null) {
        if ((Wa(e, n, a, !1), (a & n.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && n.child !== e.child) throw Error(r(153));
    if (n.child !== null) {
      for (
        e = n.child, a = un(e, e.pendingProps), n.child = a, a.return = n;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (a = a.sibling = un(e, e.pendingProps)),
          (a.return = n));
      a.sibling = null;
    }
    return n.child;
  }
  function Dc(e, n) {
    return (e.lanes & n) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && Rr(e)));
  }
  function n2(e, n, a) {
    switch (n.tag) {
      case 3:
        (Pe(n, n.stateNode.containerInfo),
          Ln(n, Ze, e.memoizedState.cache),
          Za());
        break;
      case 27:
      case 5:
        so(n);
        break;
      case 4:
        Pe(n, n.stateNode.containerInfo);
        break;
      case 10:
        Ln(n, n.type, n.memoizedProps.value);
        break;
      case 13:
        var l = n.memoizedState;
        if (l !== null)
          return l.dehydrated !== null
            ? (Un(n), (n.flags |= 128), null)
            : (a & n.child.childLanes) !== 0
              ? Ym(e, n, a)
              : (Un(n), (e = vn(e, n, a)), e !== null ? e.sibling : null);
        Un(n);
        break;
      case 19:
        var u = (e.flags & 128) !== 0;
        if (
          ((l = (a & n.childLanes) !== 0),
          l || (Wa(e, n, a, !1), (l = (a & n.childLanes) !== 0)),
          u)
        ) {
          if (l) return Xm(e, n, a);
          n.flags |= 128;
        }
        if (
          ((u = n.memoizedState),
          u !== null &&
            ((u.rendering = null), (u.tail = null), (u.lastEffect = null)),
          J(Qe, Qe.current),
          l)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((n.lanes = 0), _m(e, n, a));
      case 24:
        Ln(n, Ze, e.memoizedState.cache);
    }
    return vn(e, n, a);
  }
  function Fm(e, n, a) {
    if (e !== null)
      if (e.memoizedProps !== n.pendingProps) $e = !0;
      else {
        if (!Dc(e, a) && (n.flags & 128) === 0) return (($e = !1), n2(e, n, a));
        $e = (e.flags & 131072) !== 0;
      }
    else (($e = !1), Te && (n.flags & 1048576) !== 0 && Th(n, Nr, n.index));
    switch (((n.lanes = 0), n.tag)) {
      case 16:
        e: {
          e = n.pendingProps;
          var l = n.elementType,
            u = l._init;
          if (((l = u(l._payload)), (n.type = l), typeof l == "function"))
            Uo(l)
              ? ((e = Ti(l, e)), (n.tag = 1), (n = Gm(null, n, l, e, a)))
              : ((n.tag = 0), (n = Mc(null, n, l, e, a)));
          else {
            if (l != null) {
              if (((u = l.$$typeof), u === U)) {
                ((n.tag = 11), (n = km(null, n, l, e, a)));
                break e;
              } else if (u === Z) {
                ((n.tag = 14), (n = Bm(null, n, l, e, a)));
                break e;
              }
            }
            throw ((n = Me(l) || l), Error(r(306, n, "")));
          }
        }
        return n;
      case 0:
        return Mc(e, n, n.type, n.pendingProps, a);
      case 1:
        return ((l = n.type), (u = Ti(l, n.pendingProps)), Gm(e, n, l, u, a));
      case 3:
        e: {
          if ((Pe(n, n.stateNode.containerInfo), e === null))
            throw Error(r(387));
          l = n.pendingProps;
          var f = n.memoizedState;
          ((u = f.element), ec(e, n), as(n, l, null, a));
          var x = n.memoizedState;
          if (
            ((l = x.cache),
            Ln(n, Ze, l),
            l !== f.cache && Ko(n, [Ze], a, !0),
            is(),
            (l = x.element),
            f.isDehydrated)
          )
            if (
              ((f = { element: l, isDehydrated: !1, cache: x.cache }),
              (n.updateQueue.baseState = f),
              (n.memoizedState = f),
              n.flags & 256)
            ) {
              n = qm(e, n, l, a);
              break e;
            } else if (l !== u) {
              ((u = Dt(Error(r(424)), n)), Qa(u), (n = qm(e, n, l, a)));
              break e;
            } else {
              switch (((e = n.stateNode.containerInfo), e.nodeType)) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (
                _e = Yt(e.firstChild),
                  ct = n,
                  Te = !0,
                  vi = null,
                  Kt = !0,
                  a = Em(n, null, l, a),
                  n.child = a;
                a;
              )
                ((a.flags = (a.flags & -3) | 4096), (a = a.sibling));
            }
          else {
            if ((Za(), l === u)) {
              n = vn(e, n, a);
              break e;
            }
            tt(e, n, l, a);
          }
          n = n.child;
        }
        return n;
      case 26:
        return (
          Zr(e, n),
          e === null
            ? (a = Wp(n.type, null, n.pendingProps, null))
              ? (n.memoizedState = a)
              : Te ||
                ((a = n.type),
                (e = n.pendingProps),
                (l = ul(fe.current).createElement(a)),
                (l[st] = n),
                (l[ft] = e),
                it(l, a, e),
                We(l),
                (n.stateNode = l))
            : (n.memoizedState = Wp(
                n.type,
                e.memoizedProps,
                n.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          so(n),
          e === null &&
            Te &&
            ((l = n.stateNode = Kp(n.type, n.pendingProps, fe.current)),
            (ct = n),
            (Kt = !0),
            (u = _e),
            Qn(n.type) ? ((du = u), (_e = Yt(l.firstChild))) : (_e = u)),
          tt(e, n, n.pendingProps.children, a),
          Zr(e, n),
          e === null && (n.flags |= 4194304),
          n.child
        );
      case 5:
        return (
          e === null &&
            Te &&
            ((u = l = _e) &&
              ((l = R2(l, n.type, n.pendingProps, Kt)),
              l !== null
                ? ((n.stateNode = l),
                  (ct = n),
                  (_e = Yt(l.firstChild)),
                  (Kt = !1),
                  (u = !0))
                : (u = !1)),
            u || yi(n)),
          so(n),
          (u = n.type),
          (f = n.pendingProps),
          (x = e !== null ? e.memoizedProps : null),
          (l = f.children),
          lu(u, f) ? (l = null) : x !== null && lu(u, x) && (n.flags |= 32),
          n.memoizedState !== null &&
            ((u = rc(e, n, Kx, null, null, a)), (As._currentValue = u)),
          Zr(e, n),
          tt(e, n, l, a),
          n.child
        );
      case 6:
        return (
          e === null &&
            Te &&
            ((e = a = _e) &&
              ((a = D2(a, n.pendingProps, Kt)),
              a !== null
                ? ((n.stateNode = a), (ct = n), (_e = null), (e = !0))
                : (e = !1)),
            e || yi(n)),
          null
        );
      case 13:
        return Ym(e, n, a);
      case 4:
        return (
          Pe(n, n.stateNode.containerInfo),
          (l = n.pendingProps),
          e === null ? (n.child = la(n, null, l, a)) : tt(e, n, l, a),
          n.child
        );
      case 11:
        return km(e, n, n.type, n.pendingProps, a);
      case 7:
        return (tt(e, n, n.pendingProps, a), n.child);
      case 8:
        return (tt(e, n, n.pendingProps.children, a), n.child);
      case 12:
        return (tt(e, n, n.pendingProps.children, a), n.child);
      case 10:
        return (
          (l = n.pendingProps),
          Ln(n, n.type, l.value),
          tt(e, n, l.children, a),
          n.child
        );
      case 9:
        return (
          (u = n.type._context),
          (l = n.pendingProps.children),
          bi(n),
          (u = rt(u)),
          (l = l(u)),
          (n.flags |= 1),
          tt(e, n, l, a),
          n.child
        );
      case 14:
        return Bm(e, n, n.type, n.pendingProps, a);
      case 15:
        return Vm(e, n, n.type, n.pendingProps, a);
      case 19:
        return Xm(e, n, a);
      case 31:
        return (
          (l = n.pendingProps),
          (a = n.mode),
          (l = { mode: l.mode, children: l.children }),
          e === null
            ? ((a = Qr(l, a)),
              (a.ref = n.ref),
              (n.child = a),
              (a.return = n),
              (n = a))
            : ((a = un(e.child, l)),
              (a.ref = n.ref),
              (n.child = a),
              (a.return = n),
              (n = a)),
          n
        );
      case 22:
        return _m(e, n, a);
      case 24:
        return (
          bi(n),
          (l = rt(Ze)),
          e === null
            ? ((u = Wo()),
              u === null &&
                ((u = Oe),
                (f = Zo()),
                (u.pooledCache = f),
                f.refCount++,
                f !== null && (u.pooledCacheLanes |= a),
                (u = f)),
              (n.memoizedState = { parent: l, cache: u }),
              Jo(n),
              Ln(n, Ze, u))
            : ((e.lanes & a) !== 0 && (ec(e, n), as(n, null, null, a), is()),
              (u = e.memoizedState),
              (f = n.memoizedState),
              u.parent !== l
                ? ((u = { parent: l, cache: l }),
                  (n.memoizedState = u),
                  n.lanes === 0 &&
                    (n.memoizedState = n.updateQueue.baseState = u),
                  Ln(n, Ze, l))
                : ((l = f.cache),
                  Ln(n, Ze, l),
                  l !== u.cache && Ko(n, [Ze], a, !0))),
          tt(e, n, n.pendingProps.children, a),
          n.child
        );
      case 29:
        throw n.pendingProps;
    }
    throw Error(r(156, n.tag));
  }
  function yn(e) {
    e.flags |= 4;
  }
  function Km(e, n) {
    if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !n0(n))) {
      if (
        ((n = Lt.current),
        n !== null &&
          ((be & 4194048) === be
            ? Zt !== null
            : ((be & 62914560) !== be && (be & 536870912) === 0) || n !== Zt))
      )
        throw ((ts = $o), Dh);
      e.flags |= 8192;
    }
  }
  function Wr(e, n) {
    (n !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((n = e.tag !== 22 ? Af() : 536870912), (e.lanes |= n), (da |= n)));
  }
  function ds(e, n) {
    if (!Te)
      switch (e.tailMode) {
        case "hidden":
          n = e.tail;
          for (var a = null; n !== null; )
            (n.alternate !== null && (a = n), (n = n.sibling));
          a === null ? (e.tail = null) : (a.sibling = null);
          break;
        case "collapsed":
          a = e.tail;
          for (var l = null; a !== null; )
            (a.alternate !== null && (l = a), (a = a.sibling));
          l === null
            ? n || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (l.sibling = null);
      }
  }
  function ke(e) {
    var n = e.alternate !== null && e.alternate.child === e.child,
      a = 0,
      l = 0;
    if (n)
      for (var u = e.child; u !== null; )
        ((a |= u.lanes | u.childLanes),
          (l |= u.subtreeFlags & 65011712),
          (l |= u.flags & 65011712),
          (u.return = e),
          (u = u.sibling));
    else
      for (u = e.child; u !== null; )
        ((a |= u.lanes | u.childLanes),
          (l |= u.subtreeFlags),
          (l |= u.flags),
          (u.return = e),
          (u = u.sibling));
    return ((e.subtreeFlags |= l), (e.childLanes = a), n);
  }
  function i2(e, n, a) {
    var l = n.pendingProps;
    switch ((Yo(n), n.tag)) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (ke(n), null);
      case 1:
        return (ke(n), null);
      case 3:
        return (
          (a = n.stateNode),
          (l = null),
          e !== null && (l = e.memoizedState.cache),
          n.memoizedState.cache !== l && (n.flags |= 2048),
          mn(Ze),
          Dn(),
          a.pendingContext &&
            ((a.context = a.pendingContext), (a.pendingContext = null)),
          (e === null || e.child === null) &&
            (Ka(n)
              ? yn(n)
              : e === null ||
                (e.memoizedState.isDehydrated && (n.flags & 256) === 0) ||
                ((n.flags |= 1024), Ah())),
          ke(n),
          null
        );
      case 26:
        return (
          (a = n.memoizedState),
          e === null
            ? (yn(n),
              a !== null ? (ke(n), Km(n, a)) : (ke(n), (n.flags &= -16777217)))
            : a
              ? a !== e.memoizedState
                ? (yn(n), ke(n), Km(n, a))
                : (ke(n), (n.flags &= -16777217))
              : (e.memoizedProps !== l && yn(n), ke(n), (n.flags &= -16777217)),
          null
        );
      case 27:
        (or(n), (a = fe.current));
        var u = n.type;
        if (e !== null && n.stateNode != null) e.memoizedProps !== l && yn(n);
        else {
          if (!l) {
            if (n.stateNode === null) throw Error(r(166));
            return (ke(n), null);
          }
          ((e = ae.current),
            Ka(n) ? Mh(n) : ((e = Kp(u, l, a)), (n.stateNode = e), yn(n)));
        }
        return (ke(n), null);
      case 5:
        if ((or(n), (a = n.type), e !== null && n.stateNode != null))
          e.memoizedProps !== l && yn(n);
        else {
          if (!l) {
            if (n.stateNode === null) throw Error(r(166));
            return (ke(n), null);
          }
          if (((e = ae.current), Ka(n))) Mh(n);
          else {
            switch (((u = ul(fe.current)), e)) {
              case 1:
                e = u.createElementNS("http://www.w3.org/2000/svg", a);
                break;
              case 2:
                e = u.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                break;
              default:
                switch (a) {
                  case "svg":
                    e = u.createElementNS("http://www.w3.org/2000/svg", a);
                    break;
                  case "math":
                    e = u.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a,
                    );
                    break;
                  case "script":
                    ((e = u.createElement("div")),
                      (e.innerHTML = "<script><\/script>"),
                      (e = e.removeChild(e.firstChild)));
                    break;
                  case "select":
                    ((e =
                      typeof l.is == "string"
                        ? u.createElement("select", { is: l.is })
                        : u.createElement("select")),
                      l.multiple
                        ? (e.multiple = !0)
                        : l.size && (e.size = l.size));
                    break;
                  default:
                    e =
                      typeof l.is == "string"
                        ? u.createElement(a, { is: l.is })
                        : u.createElement(a);
                }
            }
            ((e[st] = n), (e[ft] = l));
            e: for (u = n.child; u !== null; ) {
              if (u.tag === 5 || u.tag === 6) e.appendChild(u.stateNode);
              else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                ((u.child.return = u), (u = u.child));
                continue;
              }
              if (u === n) break e;
              for (; u.sibling === null; ) {
                if (u.return === null || u.return === n) break e;
                u = u.return;
              }
              ((u.sibling.return = u.return), (u = u.sibling));
            }
            n.stateNode = e;
            e: switch ((it(e, a, l), a)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                e = !!l.autoFocus;
                break e;
              case "img":
                e = !0;
                break e;
              default:
                e = !1;
            }
            e && yn(n);
          }
        }
        return (ke(n), (n.flags &= -16777217), null);
      case 6:
        if (e && n.stateNode != null) e.memoizedProps !== l && yn(n);
        else {
          if (typeof l != "string" && n.stateNode === null) throw Error(r(166));
          if (((e = fe.current), Ka(n))) {
            if (
              ((e = n.stateNode),
              (a = n.memoizedProps),
              (l = null),
              (u = ct),
              u !== null)
            )
              switch (u.tag) {
                case 27:
                case 5:
                  l = u.memoizedProps;
              }
            ((e[st] = n),
              (e = !!(
                e.nodeValue === a ||
                (l !== null && l.suppressHydrationWarning === !0) ||
                Hp(e.nodeValue, a)
              )),
              e || yi(n));
          } else
            ((e = ul(e).createTextNode(l)), (e[st] = n), (n.stateNode = e));
        }
        return (ke(n), null);
      case 13:
        if (
          ((l = n.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((u = Ka(n)), l !== null && l.dehydrated !== null)) {
            if (e === null) {
              if (!u) throw Error(r(318));
              if (
                ((u = n.memoizedState),
                (u = u !== null ? u.dehydrated : null),
                !u)
              )
                throw Error(r(317));
              u[st] = n;
            } else
              (Za(),
                (n.flags & 128) === 0 && (n.memoizedState = null),
                (n.flags |= 4));
            (ke(n), (u = !1));
          } else
            ((u = Ah()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = u),
              (u = !0));
          if (!u) return n.flags & 256 ? (gn(n), n) : (gn(n), null);
        }
        if ((gn(n), (n.flags & 128) !== 0)) return ((n.lanes = a), n);
        if (
          ((a = l !== null), (e = e !== null && e.memoizedState !== null), a)
        ) {
          ((l = n.child),
            (u = null),
            l.alternate !== null &&
              l.alternate.memoizedState !== null &&
              l.alternate.memoizedState.cachePool !== null &&
              (u = l.alternate.memoizedState.cachePool.pool));
          var f = null;
          (l.memoizedState !== null &&
            l.memoizedState.cachePool !== null &&
            (f = l.memoizedState.cachePool.pool),
            f !== u && (l.flags |= 2048));
        }
        return (
          a !== e && a && (n.child.flags |= 8192),
          Wr(n, n.updateQueue),
          ke(n),
          null
        );
      case 4:
        return (Dn(), e === null && nu(n.stateNode.containerInfo), ke(n), null);
      case 10:
        return (mn(n.type), ke(n), null);
      case 19:
        if ((ee(Qe), (u = n.memoizedState), u === null)) return (ke(n), null);
        if (((l = (n.flags & 128) !== 0), (f = u.rendering), f === null))
          if (l) ds(u, !1);
          else {
            if (Ue !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = n.child; e !== null; ) {
                if (((f = Xr(e)), f !== null)) {
                  for (
                    n.flags |= 128,
                      ds(u, !1),
                      e = f.updateQueue,
                      n.updateQueue = e,
                      Wr(n, e),
                      n.subtreeFlags = 0,
                      e = a,
                      a = n.child;
                    a !== null;
                  )
                    (Sh(a, e), (a = a.sibling));
                  return (J(Qe, (Qe.current & 1) | 2), n.child);
                }
                e = e.sibling;
              }
            u.tail !== null &&
              Ft() > el &&
              ((n.flags |= 128), (l = !0), ds(u, !1), (n.lanes = 4194304));
          }
        else {
          if (!l)
            if (((e = Xr(f)), e !== null)) {
              if (
                ((n.flags |= 128),
                (l = !0),
                (e = e.updateQueue),
                (n.updateQueue = e),
                Wr(n, e),
                ds(u, !0),
                u.tail === null &&
                  u.tailMode === "hidden" &&
                  !f.alternate &&
                  !Te)
              )
                return (ke(n), null);
            } else
              2 * Ft() - u.renderingStartTime > el &&
                a !== 536870912 &&
                ((n.flags |= 128), (l = !0), ds(u, !1), (n.lanes = 4194304));
          u.isBackwards
            ? ((f.sibling = n.child), (n.child = f))
            : ((e = u.last),
              e !== null ? (e.sibling = f) : (n.child = f),
              (u.last = f));
        }
        return u.tail !== null
          ? ((n = u.tail),
            (u.rendering = n),
            (u.tail = n.sibling),
            (u.renderingStartTime = Ft()),
            (n.sibling = null),
            (e = Qe.current),
            J(Qe, l ? (e & 1) | 2 : e & 1),
            n)
          : (ke(n), null);
      case 22:
      case 23:
        return (
          gn(n),
          ac(),
          (l = n.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== l && (n.flags |= 8192)
            : l && (n.flags |= 8192),
          l
            ? (a & 536870912) !== 0 &&
              (n.flags & 128) === 0 &&
              (ke(n), n.subtreeFlags & 6 && (n.flags |= 8192))
            : ke(n),
          (a = n.updateQueue),
          a !== null && Wr(n, a.retryQueue),
          (a = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          (l = null),
          n.memoizedState !== null &&
            n.memoizedState.cachePool !== null &&
            (l = n.memoizedState.cachePool.pool),
          l !== a && (n.flags |= 2048),
          e !== null && ee(wi),
          null
        );
      case 24:
        return (
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          n.memoizedState.cache !== a && (n.flags |= 2048),
          mn(Ze),
          ke(n),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(r(156, n.tag));
  }
  function a2(e, n) {
    switch ((Yo(n), n.tag)) {
      case 1:
        return (
          (e = n.flags),
          e & 65536 ? ((n.flags = (e & -65537) | 128), n) : null
        );
      case 3:
        return (
          mn(Ze),
          Dn(),
          (e = n.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((n.flags = (e & -65537) | 128), n)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (or(n), null);
      case 13:
        if (
          (gn(n), (e = n.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (n.alternate === null) throw Error(r(340));
          Za();
        }
        return (
          (e = n.flags),
          e & 65536 ? ((n.flags = (e & -65537) | 128), n) : null
        );
      case 19:
        return (ee(Qe), null);
      case 4:
        return (Dn(), null);
      case 10:
        return (mn(n.type), null);
      case 22:
      case 23:
        return (
          gn(n),
          ac(),
          e !== null && ee(wi),
          (e = n.flags),
          e & 65536 ? ((n.flags = (e & -65537) | 128), n) : null
        );
      case 24:
        return (mn(Ze), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Zm(e, n) {
    switch ((Yo(n), n.tag)) {
      case 3:
        (mn(Ze), Dn());
        break;
      case 26:
      case 27:
      case 5:
        or(n);
        break;
      case 4:
        Dn();
        break;
      case 13:
        gn(n);
        break;
      case 19:
        ee(Qe);
        break;
      case 10:
        mn(n.type);
        break;
      case 22:
      case 23:
        (gn(n), ac(), e !== null && ee(wi));
        break;
      case 24:
        mn(Ze);
    }
  }
  function fs(e, n) {
    try {
      var a = n.updateQueue,
        l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var u = l.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            l = void 0;
            var f = a.create,
              x = a.inst;
            ((l = f()), (x.destroy = l));
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (w) {
      De(n, n.return, w);
    }
  }
  function Gn(e, n, a) {
    try {
      var l = n.updateQueue,
        u = l !== null ? l.lastEffect : null;
      if (u !== null) {
        var f = u.next;
        l = f;
        do {
          if ((l.tag & e) === e) {
            var x = l.inst,
              w = x.destroy;
            if (w !== void 0) {
              ((x.destroy = void 0), (u = n));
              var j = a,
                B = w;
              try {
                B();
              } catch (q) {
                De(u, j, q);
              }
            }
          }
          l = l.next;
        } while (l !== f);
      }
    } catch (q) {
      De(n, n.return, q);
    }
  }
  function Qm(e) {
    var n = e.updateQueue;
    if (n !== null) {
      var a = e.stateNode;
      try {
        Bh(n, a);
      } catch (l) {
        De(e, e.return, l);
      }
    }
  }
  function Wm(e, n, a) {
    ((a.props = Ti(e.type, e.memoizedProps)), (a.state = e.memoizedState));
    try {
      a.componentWillUnmount();
    } catch (l) {
      De(e, n, l);
    }
  }
  function hs(e, n) {
    try {
      var a = e.ref;
      if (a !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var l = e.stateNode;
            break;
          case 30:
            l = e.stateNode;
            break;
          default:
            l = e.stateNode;
        }
        typeof a == "function" ? (e.refCleanup = a(l)) : (a.current = l);
      }
    } catch (u) {
      De(e, n, u);
    }
  }
  function Qt(e, n) {
    var a = e.ref,
      l = e.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (u) {
          De(e, n, u);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (u) {
          De(e, n, u);
        }
      else a.current = null;
  }
  function $m(e) {
    var n = e.type,
      a = e.memoizedProps,
      l = e.stateNode;
    try {
      e: switch (n) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break e;
        case "img":
          a.src ? (l.src = a.src) : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (u) {
      De(e, e.return, u);
    }
  }
  function Oc(e, n, a) {
    try {
      var l = e.stateNode;
      (E2(l, e.type, a, n), (l[ft] = n));
    } catch (u) {
      De(e, e.return, u);
    }
  }
  function Jm(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && Qn(e.type)) ||
      e.tag === 4
    );
  }
  function Pc(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || Jm(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && Qn(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function zc(e, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      ((e = e.stateNode),
        n
          ? (a.nodeType === 9
              ? a.body
              : a.nodeName === "HTML"
                ? a.ownerDocument.body
                : a
            ).insertBefore(e, n)
          : ((n =
              a.nodeType === 9
                ? a.body
                : a.nodeName === "HTML"
                  ? a.ownerDocument.body
                  : a),
            n.appendChild(e),
            (a = a._reactRootContainer),
            a != null || n.onclick !== null || (n.onclick = cl)));
    else if (
      l !== 4 &&
      (l === 27 && Qn(e.type) && ((a = e.stateNode), (n = null)),
      (e = e.child),
      e !== null)
    )
      for (zc(e, n, a), e = e.sibling; e !== null; )
        (zc(e, n, a), (e = e.sibling));
  }
  function $r(e, n, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      ((e = e.stateNode), n ? a.insertBefore(e, n) : a.appendChild(e));
    else if (
      l !== 4 &&
      (l === 27 && Qn(e.type) && (a = e.stateNode), (e = e.child), e !== null)
    )
      for ($r(e, n, a), e = e.sibling; e !== null; )
        ($r(e, n, a), (e = e.sibling));
  }
  function ep(e) {
    var n = e.stateNode,
      a = e.memoizedProps;
    try {
      for (var l = e.type, u = n.attributes; u.length; )
        n.removeAttributeNode(u[0]);
      (it(n, l, a), (n[st] = e), (n[ft] = a));
    } catch (f) {
      De(e, e.return, f);
    }
  }
  var xn = !1,
    qe = !1,
    Lc = !1,
    tp = typeof WeakSet == "function" ? WeakSet : Set,
    Je = null;
  function s2(e, n) {
    if (((e = e.containerInfo), (su = gl), (e = fh(e)), Po(e))) {
      if ("selectionStart" in e)
        var a = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var u = l.anchorOffset,
              f = l.focusNode;
            l = l.focusOffset;
            try {
              (a.nodeType, f.nodeType);
            } catch {
              a = null;
              break e;
            }
            var x = 0,
              w = -1,
              j = -1,
              B = 0,
              q = 0,
              X = e,
              V = null;
            t: for (;;) {
              for (
                var _;
                X !== a || (u !== 0 && X.nodeType !== 3) || (w = x + u),
                  X !== f || (l !== 0 && X.nodeType !== 3) || (j = x + l),
                  X.nodeType === 3 && (x += X.nodeValue.length),
                  (_ = X.firstChild) !== null;
              )
                ((V = X), (X = _));
              for (;;) {
                if (X === e) break t;
                if (
                  (V === a && ++B === u && (w = x),
                  V === f && ++q === l && (j = x),
                  (_ = X.nextSibling) !== null)
                )
                  break;
                ((X = V), (V = X.parentNode));
              }
              X = _;
            }
            a = w === -1 || j === -1 ? null : { start: w, end: j };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      ru = { focusedElem: e, selectionRange: a }, gl = !1, Je = n;
      Je !== null;
    )
      if (
        ((n = Je), (e = n.child), (n.subtreeFlags & 1024) !== 0 && e !== null)
      )
        ((e.return = n), (Je = e));
      else
        for (; Je !== null; ) {
          switch (((n = Je), (f = n.alternate), (e = n.flags), n.tag)) {
            case 0:
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && f !== null) {
                ((e = void 0),
                  (a = n),
                  (u = f.memoizedProps),
                  (f = f.memoizedState),
                  (l = a.stateNode));
                try {
                  var ce = Ti(a.type, u, a.elementType === a.type);
                  ((e = l.getSnapshotBeforeUpdate(ce, f)),
                    (l.__reactInternalSnapshotBeforeUpdate = e));
                } catch (re) {
                  De(a, a.return, re);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = n.stateNode.containerInfo), (a = e.nodeType), a === 9)
                )
                  cu(e);
                else if (a === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      cu(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(r(163));
          }
          if (((e = n.sibling), e !== null)) {
            ((e.return = n.return), (Je = e));
            break;
          }
          Je = n.return;
        }
  }
  function np(e, n, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        (qn(e, a), l & 4 && fs(5, a));
        break;
      case 1:
        if ((qn(e, a), l & 4))
          if (((e = a.stateNode), n === null))
            try {
              e.componentDidMount();
            } catch (x) {
              De(a, a.return, x);
            }
          else {
            var u = Ti(a.type, n.memoizedProps);
            n = n.memoizedState;
            try {
              e.componentDidUpdate(u, n, e.__reactInternalSnapshotBeforeUpdate);
            } catch (x) {
              De(a, a.return, x);
            }
          }
        (l & 64 && Qm(a), l & 512 && hs(a, a.return));
        break;
      case 3:
        if ((qn(e, a), l & 64 && ((e = a.updateQueue), e !== null))) {
          if (((n = null), a.child !== null))
            switch (a.child.tag) {
              case 27:
              case 5:
                n = a.child.stateNode;
                break;
              case 1:
                n = a.child.stateNode;
            }
          try {
            Bh(e, n);
          } catch (x) {
            De(a, a.return, x);
          }
        }
        break;
      case 27:
        n === null && l & 4 && ep(a);
      case 26:
      case 5:
        (qn(e, a), n === null && l & 4 && $m(a), l & 512 && hs(a, a.return));
        break;
      case 12:
        qn(e, a);
        break;
      case 13:
        (qn(e, a),
          l & 4 && sp(e, a),
          l & 64 &&
            ((e = a.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((a = m2.bind(null, a)), O2(e, a)))));
        break;
      case 22:
        if (((l = a.memoizedState !== null || xn), !l)) {
          ((n = (n !== null && n.memoizedState !== null) || qe), (u = xn));
          var f = qe;
          ((xn = l),
            (qe = n) && !f ? Yn(e, a, (a.subtreeFlags & 8772) !== 0) : qn(e, a),
            (xn = u),
            (qe = f));
        }
        break;
      case 30:
        break;
      default:
        qn(e, a);
    }
  }
  function ip(e) {
    var n = e.alternate;
    (n !== null && ((e.alternate = null), ip(n)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((n = e.stateNode), n !== null && mo(n)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var ze = null,
    pt = !1;
  function bn(e, n, a) {
    for (a = a.child; a !== null; ) (ap(e, n, a), (a = a.sibling));
  }
  function ap(e, n, a) {
    if (xt && typeof xt.onCommitFiberUnmount == "function")
      try {
        xt.onCommitFiberUnmount(za, a);
      } catch {}
    switch (a.tag) {
      case 26:
        (qe || Qt(a, n),
          bn(e, n, a),
          a.memoizedState
            ? a.memoizedState.count--
            : a.stateNode && ((a = a.stateNode), a.parentNode.removeChild(a)));
        break;
      case 27:
        qe || Qt(a, n);
        var l = ze,
          u = pt;
        (Qn(a.type) && ((ze = a.stateNode), (pt = !1)),
          bn(e, n, a),
          Ss(a.stateNode),
          (ze = l),
          (pt = u));
        break;
      case 5:
        qe || Qt(a, n);
      case 6:
        if (
          ((l = ze),
          (u = pt),
          (ze = null),
          bn(e, n, a),
          (ze = l),
          (pt = u),
          ze !== null)
        )
          if (pt)
            try {
              (ze.nodeType === 9
                ? ze.body
                : ze.nodeName === "HTML"
                  ? ze.ownerDocument.body
                  : ze
              ).removeChild(a.stateNode);
            } catch (f) {
              De(a, n, f);
            }
          else
            try {
              ze.removeChild(a.stateNode);
            } catch (f) {
              De(a, n, f);
            }
        break;
      case 18:
        ze !== null &&
          (pt
            ? ((e = ze),
              Xp(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                a.stateNode,
              ),
              Rs(e))
            : Xp(ze, a.stateNode));
        break;
      case 4:
        ((l = ze),
          (u = pt),
          (ze = a.stateNode.containerInfo),
          (pt = !0),
          bn(e, n, a),
          (ze = l),
          (pt = u));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (qe || Gn(2, a, n), qe || Gn(4, a, n), bn(e, n, a));
        break;
      case 1:
        (qe ||
          (Qt(a, n),
          (l = a.stateNode),
          typeof l.componentWillUnmount == "function" && Wm(a, n, l)),
          bn(e, n, a));
        break;
      case 21:
        bn(e, n, a);
        break;
      case 22:
        ((qe = (l = qe) || a.memoizedState !== null), bn(e, n, a), (qe = l));
        break;
      default:
        bn(e, n, a);
    }
  }
  function sp(e, n) {
    if (
      n.memoizedState === null &&
      ((e = n.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        Rs(e);
      } catch (a) {
        De(n, n.return, a);
      }
  }
  function r2(e) {
    switch (e.tag) {
      case 13:
      case 19:
        var n = e.stateNode;
        return (n === null && (n = e.stateNode = new tp()), n);
      case 22:
        return (
          (e = e.stateNode),
          (n = e._retryCache),
          n === null && (n = e._retryCache = new tp()),
          n
        );
      default:
        throw Error(r(435, e.tag));
    }
  }
  function kc(e, n) {
    var a = r2(e);
    n.forEach(function (l) {
      var u = p2.bind(null, e, l);
      a.has(l) || (a.add(l), l.then(u, u));
    });
  }
  function Tt(e, n) {
    var a = n.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var u = a[l],
          f = e,
          x = n,
          w = x;
        e: for (; w !== null; ) {
          switch (w.tag) {
            case 27:
              if (Qn(w.type)) {
                ((ze = w.stateNode), (pt = !1));
                break e;
              }
              break;
            case 5:
              ((ze = w.stateNode), (pt = !1));
              break e;
            case 3:
            case 4:
              ((ze = w.stateNode.containerInfo), (pt = !0));
              break e;
          }
          w = w.return;
        }
        if (ze === null) throw Error(r(160));
        (ap(f, x, u),
          (ze = null),
          (pt = !1),
          (f = u.alternate),
          f !== null && (f.return = null),
          (u.return = null));
      }
    if (n.subtreeFlags & 13878)
      for (n = n.child; n !== null; ) (rp(n, e), (n = n.sibling));
  }
  var qt = null;
  function rp(e, n) {
    var a = e.alternate,
      l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (Tt(n, e),
          Mt(e),
          l & 4 && (Gn(3, e, e.return), fs(3, e), Gn(5, e, e.return)));
        break;
      case 1:
        (Tt(n, e),
          Mt(e),
          l & 512 && (qe || a === null || Qt(a, a.return)),
          l & 64 &&
            xn &&
            ((e = e.updateQueue),
            e !== null &&
              ((l = e.callbacks),
              l !== null &&
                ((a = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = a === null ? l : a.concat(l))))));
        break;
      case 26:
        var u = qt;
        if (
          (Tt(n, e),
          Mt(e),
          l & 512 && (qe || a === null || Qt(a, a.return)),
          l & 4)
        ) {
          var f = a !== null ? a.memoizedState : null;
          if (((l = e.memoizedState), a === null))
            if (l === null)
              if (e.stateNode === null) {
                e: {
                  ((l = e.type),
                    (a = e.memoizedProps),
                    (u = u.ownerDocument || u));
                  t: switch (l) {
                    case "title":
                      ((f = u.getElementsByTagName("title")[0]),
                        (!f ||
                          f[Ba] ||
                          f[st] ||
                          f.namespaceURI === "http://www.w3.org/2000/svg" ||
                          f.hasAttribute("itemprop")) &&
                          ((f = u.createElement(l)),
                          u.head.insertBefore(
                            f,
                            u.querySelector("head > title"),
                          )),
                        it(f, l, a),
                        (f[st] = e),
                        We(f),
                        (l = f));
                      break e;
                    case "link":
                      var x = e0("link", "href", u).get(l + (a.href || ""));
                      if (x) {
                        for (var w = 0; w < x.length; w++)
                          if (
                            ((f = x[w]),
                            f.getAttribute("href") ===
                              (a.href == null || a.href === ""
                                ? null
                                : a.href) &&
                              f.getAttribute("rel") ===
                                (a.rel == null ? null : a.rel) &&
                              f.getAttribute("title") ===
                                (a.title == null ? null : a.title) &&
                              f.getAttribute("crossorigin") ===
                                (a.crossOrigin == null ? null : a.crossOrigin))
                          ) {
                            x.splice(w, 1);
                            break t;
                          }
                      }
                      ((f = u.createElement(l)),
                        it(f, l, a),
                        u.head.appendChild(f));
                      break;
                    case "meta":
                      if (
                        (x = e0("meta", "content", u).get(
                          l + (a.content || ""),
                        ))
                      ) {
                        for (w = 0; w < x.length; w++)
                          if (
                            ((f = x[w]),
                            f.getAttribute("content") ===
                              (a.content == null ? null : "" + a.content) &&
                              f.getAttribute("name") ===
                                (a.name == null ? null : a.name) &&
                              f.getAttribute("property") ===
                                (a.property == null ? null : a.property) &&
                              f.getAttribute("http-equiv") ===
                                (a.httpEquiv == null ? null : a.httpEquiv) &&
                              f.getAttribute("charset") ===
                                (a.charSet == null ? null : a.charSet))
                          ) {
                            x.splice(w, 1);
                            break t;
                          }
                      }
                      ((f = u.createElement(l)),
                        it(f, l, a),
                        u.head.appendChild(f));
                      break;
                    default:
                      throw Error(r(468, l));
                  }
                  ((f[st] = e), We(f), (l = f));
                }
                e.stateNode = l;
              } else t0(u, e.type, e.stateNode);
            else e.stateNode = Jp(u, l, e.memoizedProps);
          else
            f !== l
              ? (f === null
                  ? a.stateNode !== null &&
                    ((a = a.stateNode), a.parentNode.removeChild(a))
                  : f.count--,
                l === null
                  ? t0(u, e.type, e.stateNode)
                  : Jp(u, l, e.memoizedProps))
              : l === null &&
                e.stateNode !== null &&
                Oc(e, e.memoizedProps, a.memoizedProps);
        }
        break;
      case 27:
        (Tt(n, e),
          Mt(e),
          l & 512 && (qe || a === null || Qt(a, a.return)),
          a !== null && l & 4 && Oc(e, e.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          (Tt(n, e),
          Mt(e),
          l & 512 && (qe || a === null || Qt(a, a.return)),
          e.flags & 32)
        ) {
          u = e.stateNode;
          try {
            qi(u, "");
          } catch (_) {
            De(e, e.return, _);
          }
        }
        (l & 4 &&
          e.stateNode != null &&
          ((u = e.memoizedProps), Oc(e, u, a !== null ? a.memoizedProps : u)),
          l & 1024 && (Lc = !0));
        break;
      case 6:
        if ((Tt(n, e), Mt(e), l & 4)) {
          if (e.stateNode === null) throw Error(r(162));
          ((l = e.memoizedProps), (a = e.stateNode));
          try {
            a.nodeValue = l;
          } catch (_) {
            De(e, e.return, _);
          }
        }
        break;
      case 3:
        if (
          ((hl = null),
          (u = qt),
          (qt = dl(n.containerInfo)),
          Tt(n, e),
          (qt = u),
          Mt(e),
          l & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            Rs(n.containerInfo);
          } catch (_) {
            De(e, e.return, _);
          }
        Lc && ((Lc = !1), lp(e));
        break;
      case 4:
        ((l = qt),
          (qt = dl(e.stateNode.containerInfo)),
          Tt(n, e),
          Mt(e),
          (qt = l));
        break;
      case 12:
        (Tt(n, e), Mt(e));
        break;
      case 13:
        (Tt(n, e),
          Mt(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (Gc = Ft()),
          l & 4 &&
            ((l = e.updateQueue),
            l !== null && ((e.updateQueue = null), kc(e, l))));
        break;
      case 22:
        u = e.memoizedState !== null;
        var j = a !== null && a.memoizedState !== null,
          B = xn,
          q = qe;
        if (
          ((xn = B || u),
          (qe = q || j),
          Tt(n, e),
          (qe = q),
          (xn = B),
          Mt(e),
          l & 8192)
        )
          e: for (
            n = e.stateNode,
              n._visibility = u ? n._visibility & -2 : n._visibility | 1,
              u && (a === null || j || xn || qe || Mi(e)),
              a = null,
              n = e;
            ;
          ) {
            if (n.tag === 5 || n.tag === 26) {
              if (a === null) {
                j = a = n;
                try {
                  if (((f = j.stateNode), u))
                    ((x = f.style),
                      typeof x.setProperty == "function"
                        ? x.setProperty("display", "none", "important")
                        : (x.display = "none"));
                  else {
                    w = j.stateNode;
                    var X = j.memoizedProps.style,
                      V =
                        X != null && X.hasOwnProperty("display")
                          ? X.display
                          : null;
                    w.style.display =
                      V == null || typeof V == "boolean" ? "" : ("" + V).trim();
                  }
                } catch (_) {
                  De(j, j.return, _);
                }
              }
            } else if (n.tag === 6) {
              if (a === null) {
                j = n;
                try {
                  j.stateNode.nodeValue = u ? "" : j.memoizedProps;
                } catch (_) {
                  De(j, j.return, _);
                }
              }
            } else if (
              ((n.tag !== 22 && n.tag !== 23) ||
                n.memoizedState === null ||
                n === e) &&
              n.child !== null
            ) {
              ((n.child.return = n), (n = n.child));
              continue;
            }
            if (n === e) break e;
            for (; n.sibling === null; ) {
              if (n.return === null || n.return === e) break e;
              (a === n && (a = null), (n = n.return));
            }
            (a === n && (a = null),
              (n.sibling.return = n.return),
              (n = n.sibling));
          }
        l & 4 &&
          ((l = e.updateQueue),
          l !== null &&
            ((a = l.retryQueue),
            a !== null && ((l.retryQueue = null), kc(e, a))));
        break;
      case 19:
        (Tt(n, e),
          Mt(e),
          l & 4 &&
            ((l = e.updateQueue),
            l !== null && ((e.updateQueue = null), kc(e, l))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (Tt(n, e), Mt(e));
    }
  }
  function Mt(e) {
    var n = e.flags;
    if (n & 2) {
      try {
        for (var a, l = e.return; l !== null; ) {
          if (Jm(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        if (a == null) throw Error(r(160));
        switch (a.tag) {
          case 27:
            var u = a.stateNode,
              f = Pc(e);
            $r(e, f, u);
            break;
          case 5:
            var x = a.stateNode;
            a.flags & 32 && (qi(x, ""), (a.flags &= -33));
            var w = Pc(e);
            $r(e, w, x);
            break;
          case 3:
          case 4:
            var j = a.stateNode.containerInfo,
              B = Pc(e);
            zc(e, B, j);
            break;
          default:
            throw Error(r(161));
        }
      } catch (q) {
        De(e, e.return, q);
      }
      e.flags &= -3;
    }
    n & 4096 && (e.flags &= -4097);
  }
  function lp(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var n = e;
        (lp(n),
          n.tag === 5 && n.flags & 1024 && n.stateNode.reset(),
          (e = e.sibling));
      }
  }
  function qn(e, n) {
    if (n.subtreeFlags & 8772)
      for (n = n.child; n !== null; ) (np(e, n.alternate, n), (n = n.sibling));
  }
  function Mi(e) {
    for (e = e.child; e !== null; ) {
      var n = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (Gn(4, n, n.return), Mi(n));
          break;
        case 1:
          Qt(n, n.return);
          var a = n.stateNode;
          (typeof a.componentWillUnmount == "function" && Wm(n, n.return, a),
            Mi(n));
          break;
        case 27:
          Ss(n.stateNode);
        case 26:
        case 5:
          (Qt(n, n.return), Mi(n));
          break;
        case 22:
          n.memoizedState === null && Mi(n);
          break;
        case 30:
          Mi(n);
          break;
        default:
          Mi(n);
      }
      e = e.sibling;
    }
  }
  function Yn(e, n, a) {
    for (a = a && (n.subtreeFlags & 8772) !== 0, n = n.child; n !== null; ) {
      var l = n.alternate,
        u = e,
        f = n,
        x = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          (Yn(u, f, a), fs(4, f));
          break;
        case 1:
          if (
            (Yn(u, f, a),
            (l = f),
            (u = l.stateNode),
            typeof u.componentDidMount == "function")
          )
            try {
              u.componentDidMount();
            } catch (B) {
              De(l, l.return, B);
            }
          if (((l = f), (u = l.updateQueue), u !== null)) {
            var w = l.stateNode;
            try {
              var j = u.shared.hiddenCallbacks;
              if (j !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < j.length; u++)
                  kh(j[u], w);
            } catch (B) {
              De(l, l.return, B);
            }
          }
          (a && x & 64 && Qm(f), hs(f, f.return));
          break;
        case 27:
          ep(f);
        case 26:
        case 5:
          (Yn(u, f, a), a && l === null && x & 4 && $m(f), hs(f, f.return));
          break;
        case 12:
          Yn(u, f, a);
          break;
        case 13:
          (Yn(u, f, a), a && x & 4 && sp(u, f));
          break;
        case 22:
          (f.memoizedState === null && Yn(u, f, a), hs(f, f.return));
          break;
        case 30:
          break;
        default:
          Yn(u, f, a);
      }
      n = n.sibling;
    }
  }
  function Bc(e, n) {
    var a = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (a = e.memoizedState.cachePool.pool),
      (e = null),
      n.memoizedState !== null &&
        n.memoizedState.cachePool !== null &&
        (e = n.memoizedState.cachePool.pool),
      e !== a && (e != null && e.refCount++, a != null && $a(a)));
  }
  function Vc(e, n) {
    ((e = null),
      n.alternate !== null && (e = n.alternate.memoizedState.cache),
      (n = n.memoizedState.cache),
      n !== e && (n.refCount++, e != null && $a(e)));
  }
  function Wt(e, n, a, l) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) (op(e, n, a, l), (n = n.sibling));
  }
  function op(e, n, a, l) {
    var u = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        (Wt(e, n, a, l), u & 2048 && fs(9, n));
        break;
      case 1:
        Wt(e, n, a, l);
        break;
      case 3:
        (Wt(e, n, a, l),
          u & 2048 &&
            ((e = null),
            n.alternate !== null && (e = n.alternate.memoizedState.cache),
            (n = n.memoizedState.cache),
            n !== e && (n.refCount++, e != null && $a(e))));
        break;
      case 12:
        if (u & 2048) {
          (Wt(e, n, a, l), (e = n.stateNode));
          try {
            var f = n.memoizedProps,
              x = f.id,
              w = f.onPostCommit;
            typeof w == "function" &&
              w(
                x,
                n.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0,
              );
          } catch (j) {
            De(n, n.return, j);
          }
        } else Wt(e, n, a, l);
        break;
      case 13:
        Wt(e, n, a, l);
        break;
      case 23:
        break;
      case 22:
        ((f = n.stateNode),
          (x = n.alternate),
          n.memoizedState !== null
            ? f._visibility & 2
              ? Wt(e, n, a, l)
              : ms(e, n)
            : f._visibility & 2
              ? Wt(e, n, a, l)
              : ((f._visibility |= 2),
                oa(e, n, a, l, (n.subtreeFlags & 10256) !== 0)),
          u & 2048 && Bc(x, n));
        break;
      case 24:
        (Wt(e, n, a, l), u & 2048 && Vc(n.alternate, n));
        break;
      default:
        Wt(e, n, a, l);
    }
  }
  function oa(e, n, a, l, u) {
    for (u = u && (n.subtreeFlags & 10256) !== 0, n = n.child; n !== null; ) {
      var f = e,
        x = n,
        w = a,
        j = l,
        B = x.flags;
      switch (x.tag) {
        case 0:
        case 11:
        case 15:
          (oa(f, x, w, j, u), fs(8, x));
          break;
        case 23:
          break;
        case 22:
          var q = x.stateNode;
          (x.memoizedState !== null
            ? q._visibility & 2
              ? oa(f, x, w, j, u)
              : ms(f, x)
            : ((q._visibility |= 2), oa(f, x, w, j, u)),
            u && B & 2048 && Bc(x.alternate, x));
          break;
        case 24:
          (oa(f, x, w, j, u), u && B & 2048 && Vc(x.alternate, x));
          break;
        default:
          oa(f, x, w, j, u);
      }
      n = n.sibling;
    }
  }
  function ms(e, n) {
    if (n.subtreeFlags & 10256)
      for (n = n.child; n !== null; ) {
        var a = e,
          l = n,
          u = l.flags;
        switch (l.tag) {
          case 22:
            (ms(a, l), u & 2048 && Bc(l.alternate, l));
            break;
          case 24:
            (ms(a, l), u & 2048 && Vc(l.alternate, l));
            break;
          default:
            ms(a, l);
        }
        n = n.sibling;
      }
  }
  var ps = 8192;
  function ca(e) {
    if (e.subtreeFlags & ps)
      for (e = e.child; e !== null; ) (cp(e), (e = e.sibling));
  }
  function cp(e) {
    switch (e.tag) {
      case 26:
        (ca(e),
          e.flags & ps &&
            e.memoizedState !== null &&
            I2(qt, e.memoizedState, e.memoizedProps));
        break;
      case 5:
        ca(e);
        break;
      case 3:
      case 4:
        var n = qt;
        ((qt = dl(e.stateNode.containerInfo)), ca(e), (qt = n));
        break;
      case 22:
        e.memoizedState === null &&
          ((n = e.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = ps), (ps = 16777216), ca(e), (ps = n))
            : ca(e));
        break;
      default:
        ca(e);
    }
  }
  function up(e) {
    var n = e.alternate;
    if (n !== null && ((e = n.child), e !== null)) {
      n.child = null;
      do ((n = e.sibling), (e.sibling = null), (e = n));
      while (e !== null);
    }
  }
  function gs(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var a = 0; a < n.length; a++) {
          var l = n[a];
          ((Je = l), fp(l, e));
        }
      up(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) (dp(e), (e = e.sibling));
  }
  function dp(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (gs(e), e.flags & 2048 && Gn(9, e, e.return));
        break;
      case 3:
        gs(e);
        break;
      case 12:
        gs(e);
        break;
      case 22:
        var n = e.stateNode;
        e.memoizedState !== null &&
        n._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((n._visibility &= -3), Jr(e))
          : gs(e);
        break;
      default:
        gs(e);
    }
  }
  function Jr(e) {
    var n = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (n !== null)
        for (var a = 0; a < n.length; a++) {
          var l = n[a];
          ((Je = l), fp(l, e));
        }
      up(e);
    }
    for (e = e.child; e !== null; ) {
      switch (((n = e), n.tag)) {
        case 0:
        case 11:
        case 15:
          (Gn(8, n, n.return), Jr(n));
          break;
        case 22:
          ((a = n.stateNode),
            a._visibility & 2 && ((a._visibility &= -3), Jr(n)));
          break;
        default:
          Jr(n);
      }
      e = e.sibling;
    }
  }
  function fp(e, n) {
    for (; Je !== null; ) {
      var a = Je;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Gn(8, a, n);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          $a(a.memoizedState.cache);
      }
      if (((l = a.child), l !== null)) ((l.return = a), (Je = l));
      else
        e: for (a = e; Je !== null; ) {
          l = Je;
          var u = l.sibling,
            f = l.return;
          if ((ip(l), l === a)) {
            Je = null;
            break e;
          }
          if (u !== null) {
            ((u.return = f), (Je = u));
            break e;
          }
          Je = f;
        }
    }
  }
  var l2 = {
      getCacheForType: function (e) {
        var n = rt(Ze),
          a = n.data.get(e);
        return (a === void 0 && ((a = e()), n.data.set(e, a)), a);
      },
    },
    o2 = typeof WeakMap == "function" ? WeakMap : Map,
    Ee = 0,
    Oe = null,
    ve = null,
    be = 0,
    Ae = 0,
    Et = null,
    In = !1,
    ua = !1,
    _c = !1,
    wn = 0,
    Ue = 0,
    Xn = 0,
    Ei = 0,
    Uc = 0,
    kt = 0,
    da = 0,
    vs = null,
    gt = null,
    Hc = !1,
    Gc = 0,
    el = 1 / 0,
    tl = null,
    Fn = null,
    nt = 0,
    Kn = null,
    fa = null,
    ha = 0,
    qc = 0,
    Yc = null,
    hp = null,
    ys = 0,
    Ic = null;
  function At() {
    if ((Ee & 2) !== 0 && be !== 0) return be & -be;
    if (L.T !== null) {
      var e = ea;
      return e !== 0 ? e : $c();
    }
    return Nf();
  }
  function mp() {
    kt === 0 && (kt = (be & 536870912) === 0 || Te ? Ef() : 536870912);
    var e = Lt.current;
    return (e !== null && (e.flags |= 32), kt);
  }
  function jt(e, n, a) {
    (((e === Oe && (Ae === 2 || Ae === 9)) || e.cancelPendingCommit !== null) &&
      (ma(e, 0), Zn(e, be, kt, !1)),
      ka(e, a),
      ((Ee & 2) === 0 || e !== Oe) &&
        (e === Oe &&
          ((Ee & 2) === 0 && (Ei |= a), Ue === 4 && Zn(e, be, kt, !1)),
        $t(e)));
  }
  function pp(e, n, a) {
    if ((Ee & 6) !== 0) throw Error(r(327));
    var l = (!a && (n & 124) === 0 && (n & e.expiredLanes) === 0) || La(e, n),
      u = l ? d2(e, n) : Kc(e, n, !0),
      f = l;
    do {
      if (u === 0) {
        ua && !l && Zn(e, n, 0, !1);
        break;
      } else {
        if (((a = e.current.alternate), f && !c2(a))) {
          ((u = Kc(e, n, !1)), (f = !1));
          continue;
        }
        if (u === 2) {
          if (((f = n), e.errorRecoveryDisabledLanes & f)) var x = 0;
          else
            ((x = e.pendingLanes & -536870913),
              (x = x !== 0 ? x : x & 536870912 ? 536870912 : 0));
          if (x !== 0) {
            n = x;
            e: {
              var w = e;
              u = vs;
              var j = w.current.memoizedState.isDehydrated;
              if ((j && (ma(w, x).flags |= 256), (x = Kc(w, x, !1)), x !== 2)) {
                if (_c && !j) {
                  ((w.errorRecoveryDisabledLanes |= f), (Ei |= f), (u = 4));
                  break e;
                }
                ((f = gt),
                  (gt = u),
                  f !== null &&
                    (gt === null ? (gt = f) : gt.push.apply(gt, f)));
              }
              u = x;
            }
            if (((f = !1), u !== 2)) continue;
          }
        }
        if (u === 1) {
          (ma(e, 0), Zn(e, n, 0, !0));
          break;
        }
        e: {
          switch (((l = e), (f = u), f)) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((n & 4194048) !== n) break;
            case 6:
              Zn(l, n, kt, !In);
              break e;
            case 2:
              gt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((n & 62914560) === n && ((u = Gc + 300 - Ft()), 10 < u)) {
            if ((Zn(l, n, kt, !In), fr(l, 0, !0) !== 0)) break e;
            l.timeoutHandle = Yp(
              gp.bind(null, l, a, gt, tl, Hc, n, kt, Ei, da, In, f, 2, -0, 0),
              u,
            );
            break e;
          }
          gp(l, a, gt, tl, Hc, n, kt, Ei, da, In, f, 0, -0, 0);
        }
      }
      break;
    } while (!0);
    $t(e);
  }
  function gp(e, n, a, l, u, f, x, w, j, B, q, X, V, _) {
    if (
      ((e.timeoutHandle = -1),
      (X = n.subtreeFlags),
      (X & 8192 || (X & 16785408) === 16785408) &&
        ((Es = { stylesheets: null, count: 0, unsuspend: Y2 }),
        cp(n),
        (X = X2()),
        X !== null))
    ) {
      ((e.cancelPendingCommit = X(
        Tp.bind(null, e, n, f, a, l, u, x, w, j, q, 1, V, _),
      )),
        Zn(e, f, x, !B));
      return;
    }
    Tp(e, n, f, a, l, u, x, w, j);
  }
  function c2(e) {
    for (var n = e; ; ) {
      var a = n.tag;
      if (
        (a === 0 || a === 11 || a === 15) &&
        n.flags & 16384 &&
        ((a = n.updateQueue), a !== null && ((a = a.stores), a !== null))
      )
        for (var l = 0; l < a.length; l++) {
          var u = a[l],
            f = u.getSnapshot;
          u = u.value;
          try {
            if (!wt(f(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (((a = n.child), n.subtreeFlags & 16384 && a !== null))
        ((a.return = n), (n = a));
      else {
        if (n === e) break;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === e) return !0;
          n = n.return;
        }
        ((n.sibling.return = n.return), (n = n.sibling));
      }
    }
    return !0;
  }
  function Zn(e, n, a, l) {
    ((n &= ~Uc),
      (n &= ~Ei),
      (e.suspendedLanes |= n),
      (e.pingedLanes &= ~n),
      l && (e.warmLanes |= n),
      (l = e.expirationTimes));
    for (var u = n; 0 < u; ) {
      var f = 31 - bt(u),
        x = 1 << f;
      ((l[f] = -1), (u &= ~x));
    }
    a !== 0 && jf(e, a, n);
  }
  function nl() {
    return (Ee & 6) === 0 ? (xs(0), !1) : !0;
  }
  function Xc() {
    if (ve !== null) {
      if (Ae === 0) var e = ve.return;
      else ((e = ve), (hn = xi = null), cc(e), (ra = null), (cs = 0), (e = ve));
      for (; e !== null; ) (Zm(e.alternate, e), (e = e.return));
      ve = null;
    }
  }
  function ma(e, n) {
    var a = e.timeoutHandle;
    (a !== -1 && ((e.timeoutHandle = -1), j2(a)),
      (a = e.cancelPendingCommit),
      a !== null && ((e.cancelPendingCommit = null), a()),
      Xc(),
      (Oe = e),
      (ve = a = un(e.current, null)),
      (be = n),
      (Ae = 0),
      (Et = null),
      (In = !1),
      (ua = La(e, n)),
      (_c = !1),
      (da = kt = Uc = Ei = Xn = Ue = 0),
      (gt = vs = null),
      (Hc = !1),
      (n & 8) !== 0 && (n |= n & 32));
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= n; 0 < l; ) {
        var u = 31 - bt(l),
          f = 1 << u;
        ((n |= e[u]), (l &= ~f));
      }
    return ((wn = n), Mr(), a);
  }
  function vp(e, n) {
    ((pe = null),
      (L.H = qr),
      n === es || n === Pr
        ? ((n = zh()), (Ae = 3))
        : n === Dh
          ? ((n = zh()), (Ae = 4))
          : (Ae =
              n === Lm
                ? 8
                : n !== null &&
                    typeof n == "object" &&
                    typeof n.then == "function"
                  ? 6
                  : 1),
      (Et = n),
      ve === null && ((Ue = 1), Kr(e, Dt(n, e.current))));
  }
  function yp() {
    var e = L.H;
    return ((L.H = qr), e === null ? qr : e);
  }
  function xp() {
    var e = L.A;
    return ((L.A = l2), e);
  }
  function Fc() {
    ((Ue = 4),
      In || ((be & 4194048) !== be && Lt.current !== null) || (ua = !0),
      ((Xn & 134217727) === 0 && (Ei & 134217727) === 0) ||
        Oe === null ||
        Zn(Oe, be, kt, !1));
  }
  function Kc(e, n, a) {
    var l = Ee;
    Ee |= 2;
    var u = yp(),
      f = xp();
    ((Oe !== e || be !== n) && ((tl = null), ma(e, n)), (n = !1));
    var x = Ue;
    e: do
      try {
        if (Ae !== 0 && ve !== null) {
          var w = ve,
            j = Et;
          switch (Ae) {
            case 8:
              (Xc(), (x = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Lt.current === null && (n = !0);
              var B = Ae;
              if (((Ae = 0), (Et = null), pa(e, w, j, B), a && ua)) {
                x = 0;
                break e;
              }
              break;
            default:
              ((B = Ae), (Ae = 0), (Et = null), pa(e, w, j, B));
          }
        }
        (u2(), (x = Ue));
        break;
      } catch (q) {
        vp(e, q);
      }
    while (!0);
    return (
      n && e.shellSuspendCounter++,
      (hn = xi = null),
      (Ee = l),
      (L.H = u),
      (L.A = f),
      ve === null && ((Oe = null), (be = 0), Mr()),
      x
    );
  }
  function u2() {
    for (; ve !== null; ) bp(ve);
  }
  function d2(e, n) {
    var a = Ee;
    Ee |= 2;
    var l = yp(),
      u = xp();
    Oe !== e || be !== n
      ? ((tl = null), (el = Ft() + 500), ma(e, n))
      : (ua = La(e, n));
    e: do
      try {
        if (Ae !== 0 && ve !== null) {
          n = ve;
          var f = Et;
          t: switch (Ae) {
            case 1:
              ((Ae = 0), (Et = null), pa(e, n, f, 1));
              break;
            case 2:
            case 9:
              if (Oh(f)) {
                ((Ae = 0), (Et = null), wp(n));
                break;
              }
              ((n = function () {
                ((Ae !== 2 && Ae !== 9) || Oe !== e || (Ae = 7), $t(e));
              }),
                f.then(n, n));
              break e;
            case 3:
              Ae = 7;
              break e;
            case 4:
              Ae = 5;
              break e;
            case 7:
              Oh(f)
                ? ((Ae = 0), (Et = null), wp(n))
                : ((Ae = 0), (Et = null), pa(e, n, f, 7));
              break;
            case 5:
              var x = null;
              switch (ve.tag) {
                case 26:
                  x = ve.memoizedState;
                case 5:
                case 27:
                  var w = ve;
                  if (!x || n0(x)) {
                    ((Ae = 0), (Et = null));
                    var j = w.sibling;
                    if (j !== null) ve = j;
                    else {
                      var B = w.return;
                      B !== null ? ((ve = B), il(B)) : (ve = null);
                    }
                    break t;
                  }
              }
              ((Ae = 0), (Et = null), pa(e, n, f, 5));
              break;
            case 6:
              ((Ae = 0), (Et = null), pa(e, n, f, 6));
              break;
            case 8:
              (Xc(), (Ue = 6));
              break e;
            default:
              throw Error(r(462));
          }
        }
        f2();
        break;
      } catch (q) {
        vp(e, q);
      }
    while (!0);
    return (
      (hn = xi = null),
      (L.H = l),
      (L.A = u),
      (Ee = a),
      ve !== null ? 0 : ((Oe = null), (be = 0), Mr(), Ue)
    );
  }
  function f2() {
    for (; ve !== null && !zy(); ) bp(ve);
  }
  function bp(e) {
    var n = Fm(e.alternate, e, wn);
    ((e.memoizedProps = e.pendingProps), n === null ? il(e) : (ve = n));
  }
  function wp(e) {
    var n = e,
      a = n.alternate;
    switch (n.tag) {
      case 15:
      case 0:
        n = Hm(a, n, n.pendingProps, n.type, void 0, be);
        break;
      case 11:
        n = Hm(a, n, n.pendingProps, n.type.render, n.ref, be);
        break;
      case 5:
        cc(n);
      default:
        (Zm(a, n), (n = ve = Sh(n, wn)), (n = Fm(a, n, wn)));
    }
    ((e.memoizedProps = e.pendingProps), n === null ? il(e) : (ve = n));
  }
  function pa(e, n, a, l) {
    ((hn = xi = null), cc(n), (ra = null), (cs = 0));
    var u = n.return;
    try {
      if (t2(e, u, n, a, be)) {
        ((Ue = 1), Kr(e, Dt(a, e.current)), (ve = null));
        return;
      }
    } catch (f) {
      if (u !== null) throw ((ve = u), f);
      ((Ue = 1), Kr(e, Dt(a, e.current)), (ve = null));
      return;
    }
    n.flags & 32768
      ? (Te || l === 1
          ? (e = !0)
          : ua || (be & 536870912) !== 0
            ? (e = !1)
            : ((In = e = !0),
              (l === 2 || l === 9 || l === 3 || l === 6) &&
                ((l = Lt.current),
                l !== null && l.tag === 13 && (l.flags |= 16384))),
        Sp(n, e))
      : il(n);
  }
  function il(e) {
    var n = e;
    do {
      if ((n.flags & 32768) !== 0) {
        Sp(n, In);
        return;
      }
      e = n.return;
      var a = i2(n.alternate, n, wn);
      if (a !== null) {
        ve = a;
        return;
      }
      if (((n = n.sibling), n !== null)) {
        ve = n;
        return;
      }
      ve = n = e;
    } while (n !== null);
    Ue === 0 && (Ue = 5);
  }
  function Sp(e, n) {
    do {
      var a = a2(e.alternate, e);
      if (a !== null) {
        ((a.flags &= 32767), (ve = a));
        return;
      }
      if (
        ((a = e.return),
        a !== null &&
          ((a.flags |= 32768), (a.subtreeFlags = 0), (a.deletions = null)),
        !n && ((e = e.sibling), e !== null))
      ) {
        ve = e;
        return;
      }
      ve = e = a;
    } while (e !== null);
    ((Ue = 6), (ve = null));
  }
  function Tp(e, n, a, l, u, f, x, w, j) {
    e.cancelPendingCommit = null;
    do al();
    while (nt !== 0);
    if ((Ee & 6) !== 0) throw Error(r(327));
    if (n !== null) {
      if (n === e.current) throw Error(r(177));
      if (
        ((f = n.lanes | n.childLanes),
        (f |= Vo),
        Yy(e, a, f, x, w, j),
        e === Oe && ((ve = Oe = null), (be = 0)),
        (fa = n),
        (Kn = e),
        (ha = a),
        (qc = f),
        (Yc = u),
        (hp = l),
        (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            g2(cr, function () {
              return (Cp(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (l = (n.flags & 13878) !== 0),
        (n.subtreeFlags & 13878) !== 0 || l)
      ) {
        ((l = L.T), (L.T = null), (u = K.p), (K.p = 2), (x = Ee), (Ee |= 4));
        try {
          s2(e, n, a);
        } finally {
          ((Ee = x), (K.p = u), (L.T = l));
        }
      }
      ((nt = 1), Mp(), Ep(), Ap());
    }
  }
  function Mp() {
    if (nt === 1) {
      nt = 0;
      var e = Kn,
        n = fa,
        a = (n.flags & 13878) !== 0;
      if ((n.subtreeFlags & 13878) !== 0 || a) {
        ((a = L.T), (L.T = null));
        var l = K.p;
        K.p = 2;
        var u = Ee;
        Ee |= 4;
        try {
          rp(n, e);
          var f = ru,
            x = fh(e.containerInfo),
            w = f.focusedElem,
            j = f.selectionRange;
          if (
            x !== w &&
            w &&
            w.ownerDocument &&
            dh(w.ownerDocument.documentElement, w)
          ) {
            if (j !== null && Po(w)) {
              var B = j.start,
                q = j.end;
              if ((q === void 0 && (q = B), "selectionStart" in w))
                ((w.selectionStart = B),
                  (w.selectionEnd = Math.min(q, w.value.length)));
              else {
                var X = w.ownerDocument || document,
                  V = (X && X.defaultView) || window;
                if (V.getSelection) {
                  var _ = V.getSelection(),
                    ce = w.textContent.length,
                    re = Math.min(j.start, ce),
                    Ne = j.end === void 0 ? re : Math.min(j.end, ce);
                  !_.extend && re > Ne && ((x = Ne), (Ne = re), (re = x));
                  var P = uh(w, re),
                    N = uh(w, Ne);
                  if (
                    P &&
                    N &&
                    (_.rangeCount !== 1 ||
                      _.anchorNode !== P.node ||
                      _.anchorOffset !== P.offset ||
                      _.focusNode !== N.node ||
                      _.focusOffset !== N.offset)
                  ) {
                    var k = X.createRange();
                    (k.setStart(P.node, P.offset),
                      _.removeAllRanges(),
                      re > Ne
                        ? (_.addRange(k), _.extend(N.node, N.offset))
                        : (k.setEnd(N.node, N.offset), _.addRange(k)));
                  }
                }
              }
            }
            for (X = [], _ = w; (_ = _.parentNode); )
              _.nodeType === 1 &&
                X.push({ element: _, left: _.scrollLeft, top: _.scrollTop });
            for (
              typeof w.focus == "function" && w.focus(), w = 0;
              w < X.length;
              w++
            ) {
              var Y = X[w];
              ((Y.element.scrollLeft = Y.left), (Y.element.scrollTop = Y.top));
            }
          }
          ((gl = !!su), (ru = su = null));
        } finally {
          ((Ee = u), (K.p = l), (L.T = a));
        }
      }
      ((e.current = n), (nt = 2));
    }
  }
  function Ep() {
    if (nt === 2) {
      nt = 0;
      var e = Kn,
        n = fa,
        a = (n.flags & 8772) !== 0;
      if ((n.subtreeFlags & 8772) !== 0 || a) {
        ((a = L.T), (L.T = null));
        var l = K.p;
        K.p = 2;
        var u = Ee;
        Ee |= 4;
        try {
          np(e, n.alternate, n);
        } finally {
          ((Ee = u), (K.p = l), (L.T = a));
        }
      }
      nt = 3;
    }
  }
  function Ap() {
    if (nt === 4 || nt === 3) {
      ((nt = 0), Ly());
      var e = Kn,
        n = fa,
        a = ha,
        l = hp;
      (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0
        ? (nt = 5)
        : ((nt = 0), (fa = Kn = null), jp(e, e.pendingLanes));
      var u = e.pendingLanes;
      if (
        (u === 0 && (Fn = null),
        fo(a),
        (n = n.stateNode),
        xt && typeof xt.onCommitFiberRoot == "function")
      )
        try {
          xt.onCommitFiberRoot(za, n, void 0, (n.current.flags & 128) === 128);
        } catch {}
      if (l !== null) {
        ((n = L.T), (u = K.p), (K.p = 2), (L.T = null));
        try {
          for (var f = e.onRecoverableError, x = 0; x < l.length; x++) {
            var w = l[x];
            f(w.value, { componentStack: w.stack });
          }
        } finally {
          ((L.T = n), (K.p = u));
        }
      }
      ((ha & 3) !== 0 && al(),
        $t(e),
        (u = e.pendingLanes),
        (a & 4194090) !== 0 && (u & 42) !== 0
          ? e === Ic
            ? ys++
            : ((ys = 0), (Ic = e))
          : (ys = 0),
        xs(0));
    }
  }
  function jp(e, n) {
    (e.pooledCacheLanes &= n) === 0 &&
      ((n = e.pooledCache), n != null && ((e.pooledCache = null), $a(n)));
  }
  function al(e) {
    return (Mp(), Ep(), Ap(), Cp());
  }
  function Cp() {
    if (nt !== 5) return !1;
    var e = Kn,
      n = qc;
    qc = 0;
    var a = fo(ha),
      l = L.T,
      u = K.p;
    try {
      ((K.p = 32 > a ? 32 : a), (L.T = null), (a = Yc), (Yc = null));
      var f = Kn,
        x = ha;
      if (((nt = 0), (fa = Kn = null), (ha = 0), (Ee & 6) !== 0))
        throw Error(r(331));
      var w = Ee;
      if (
        ((Ee |= 4),
        dp(f.current),
        op(f, f.current, x, a),
        (Ee = w),
        xs(0, !1),
        xt && typeof xt.onPostCommitFiberRoot == "function")
      )
        try {
          xt.onPostCommitFiberRoot(za, f);
        } catch {}
      return !0;
    } finally {
      ((K.p = u), (L.T = l), jp(e, n));
    }
  }
  function Np(e, n, a) {
    ((n = Dt(a, n)),
      (n = Tc(e.stateNode, n, 2)),
      (e = Vn(e, n, 2)),
      e !== null && (ka(e, 2), $t(e)));
  }
  function De(e, n, a) {
    if (e.tag === 3) Np(e, e, a);
    else
      for (; n !== null; ) {
        if (n.tag === 3) {
          Np(n, e, a);
          break;
        } else if (n.tag === 1) {
          var l = n.stateNode;
          if (
            typeof n.type.getDerivedStateFromError == "function" ||
            (typeof l.componentDidCatch == "function" &&
              (Fn === null || !Fn.has(l)))
          ) {
            ((e = Dt(a, e)),
              (a = Pm(2)),
              (l = Vn(n, a, 2)),
              l !== null && (zm(a, l, n, e), ka(l, 2), $t(l)));
            break;
          }
        }
        n = n.return;
      }
  }
  function Zc(e, n, a) {
    var l = e.pingCache;
    if (l === null) {
      l = e.pingCache = new o2();
      var u = new Set();
      l.set(n, u);
    } else ((u = l.get(n)), u === void 0 && ((u = new Set()), l.set(n, u)));
    u.has(a) ||
      ((_c = !0), u.add(a), (e = h2.bind(null, e, n, a)), n.then(e, e));
  }
  function h2(e, n, a) {
    var l = e.pingCache;
    (l !== null && l.delete(n),
      (e.pingedLanes |= e.suspendedLanes & a),
      (e.warmLanes &= ~a),
      Oe === e &&
        (be & a) === a &&
        (Ue === 4 || (Ue === 3 && (be & 62914560) === be && 300 > Ft() - Gc)
          ? (Ee & 2) === 0 && ma(e, 0)
          : (Uc |= a),
        da === be && (da = 0)),
      $t(e));
  }
  function Rp(e, n) {
    (n === 0 && (n = Af()), (e = Qi(e, n)), e !== null && (ka(e, n), $t(e)));
  }
  function m2(e) {
    var n = e.memoizedState,
      a = 0;
    (n !== null && (a = n.retryLane), Rp(e, a));
  }
  function p2(e, n) {
    var a = 0;
    switch (e.tag) {
      case 13:
        var l = e.stateNode,
          u = e.memoizedState;
        u !== null && (a = u.retryLane);
        break;
      case 19:
        l = e.stateNode;
        break;
      case 22:
        l = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    (l !== null && l.delete(n), Rp(e, a));
  }
  function g2(e, n) {
    return lo(e, n);
  }
  var sl = null,
    ga = null,
    Qc = !1,
    rl = !1,
    Wc = !1,
    Ai = 0;
  function $t(e) {
    (e !== ga &&
      e.next === null &&
      (ga === null ? (sl = ga = e) : (ga = ga.next = e)),
      (rl = !0),
      Qc || ((Qc = !0), y2()));
  }
  function xs(e, n) {
    if (!Wc && rl) {
      Wc = !0;
      do
        for (var a = !1, l = sl; l !== null; ) {
          if (e !== 0) {
            var u = l.pendingLanes;
            if (u === 0) var f = 0;
            else {
              var x = l.suspendedLanes,
                w = l.pingedLanes;
              ((f = (1 << (31 - bt(42 | e) + 1)) - 1),
                (f &= u & ~(x & ~w)),
                (f = f & 201326741 ? (f & 201326741) | 1 : f ? f | 2 : 0));
            }
            f !== 0 && ((a = !0), zp(l, f));
          } else
            ((f = be),
              (f = fr(
                l,
                l === Oe ? f : 0,
                l.cancelPendingCommit !== null || l.timeoutHandle !== -1,
              )),
              (f & 3) === 0 || La(l, f) || ((a = !0), zp(l, f)));
          l = l.next;
        }
      while (a);
      Wc = !1;
    }
  }
  function v2() {
    Dp();
  }
  function Dp() {
    rl = Qc = !1;
    var e = 0;
    Ai !== 0 && (A2() && (e = Ai), (Ai = 0));
    for (var n = Ft(), a = null, l = sl; l !== null; ) {
      var u = l.next,
        f = Op(l, n);
      (f === 0
        ? ((l.next = null),
          a === null ? (sl = u) : (a.next = u),
          u === null && (ga = a))
        : ((a = l), (e !== 0 || (f & 3) !== 0) && (rl = !0)),
        (l = u));
    }
    xs(e);
  }
  function Op(e, n) {
    for (
      var a = e.suspendedLanes,
        l = e.pingedLanes,
        u = e.expirationTimes,
        f = e.pendingLanes & -62914561;
      0 < f;
    ) {
      var x = 31 - bt(f),
        w = 1 << x,
        j = u[x];
      (j === -1
        ? ((w & a) === 0 || (w & l) !== 0) && (u[x] = qy(w, n))
        : j <= n && (e.expiredLanes |= w),
        (f &= ~w));
    }
    if (
      ((n = Oe),
      (a = be),
      (a = fr(
        e,
        e === n ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (l = e.callbackNode),
      a === 0 ||
        (e === n && (Ae === 2 || Ae === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        l !== null && l !== null && oo(l),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((a & 3) === 0 || La(e, a)) {
      if (((n = a & -a), n === e.callbackPriority)) return n;
      switch ((l !== null && oo(l), fo(a))) {
        case 2:
        case 8:
          a = Tf;
          break;
        case 32:
          a = cr;
          break;
        case 268435456:
          a = Mf;
          break;
        default:
          a = cr;
      }
      return (
        (l = Pp.bind(null, e)),
        (a = lo(a, l)),
        (e.callbackPriority = n),
        (e.callbackNode = a),
        n
      );
    }
    return (
      l !== null && l !== null && oo(l),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function Pp(e, n) {
    if (nt !== 0 && nt !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var a = e.callbackNode;
    if (al() && e.callbackNode !== a) return null;
    var l = be;
    return (
      (l = fr(
        e,
        e === Oe ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      l === 0
        ? null
        : (pp(e, l, n),
          Op(e, Ft()),
          e.callbackNode != null && e.callbackNode === a
            ? Pp.bind(null, e)
            : null)
    );
  }
  function zp(e, n) {
    if (al()) return null;
    pp(e, n, !0);
  }
  function y2() {
    C2(function () {
      (Ee & 6) !== 0 ? lo(Sf, v2) : Dp();
    });
  }
  function $c() {
    return (Ai === 0 && (Ai = Ef()), Ai);
  }
  function Lp(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : vr("" + e);
  }
  function kp(e, n) {
    var a = n.ownerDocument.createElement("input");
    return (
      (a.name = n.name),
      (a.value = n.value),
      e.id && a.setAttribute("form", e.id),
      n.parentNode.insertBefore(a, n),
      (e = new FormData(e)),
      a.parentNode.removeChild(a),
      e
    );
  }
  function x2(e, n, a, l, u) {
    if (n === "submit" && a && a.stateNode === u) {
      var f = Lp((u[ft] || null).action),
        x = l.submitter;
      x &&
        ((n = (n = x[ft] || null)
          ? Lp(n.formAction)
          : x.getAttribute("formAction")),
        n !== null && ((f = n), (x = null)));
      var w = new wr("action", "action", null, l, u);
      e.push({
        event: w,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (l.defaultPrevented) {
                if (Ai !== 0) {
                  var j = x ? kp(u, x) : new FormData(u);
                  yc(
                    a,
                    { pending: !0, data: j, method: u.method, action: f },
                    null,
                    j,
                  );
                }
              } else
                typeof f == "function" &&
                  (w.preventDefault(),
                  (j = x ? kp(u, x) : new FormData(u)),
                  yc(
                    a,
                    { pending: !0, data: j, method: u.method, action: f },
                    f,
                    j,
                  ));
            },
            currentTarget: u,
          },
        ],
      });
    }
  }
  for (var Jc = 0; Jc < Bo.length; Jc++) {
    var eu = Bo[Jc],
      b2 = eu.toLowerCase(),
      w2 = eu[0].toUpperCase() + eu.slice(1);
    Gt(b2, "on" + w2);
  }
  (Gt(ph, "onAnimationEnd"),
    Gt(gh, "onAnimationIteration"),
    Gt(vh, "onAnimationStart"),
    Gt("dblclick", "onDoubleClick"),
    Gt("focusin", "onFocus"),
    Gt("focusout", "onBlur"),
    Gt(Vx, "onTransitionRun"),
    Gt(_x, "onTransitionStart"),
    Gt(Ux, "onTransitionCancel"),
    Gt(yh, "onTransitionEnd"),
    Ui("onMouseEnter", ["mouseout", "mouseover"]),
    Ui("onMouseLeave", ["mouseout", "mouseover"]),
    Ui("onPointerEnter", ["pointerout", "pointerover"]),
    Ui("onPointerLeave", ["pointerout", "pointerover"]),
    ui(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    ui(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    ui("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    ui(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    ui(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    ui(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var bs =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    S2 = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(bs),
    );
  function Bp(e, n) {
    n = (n & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var l = e[a],
        u = l.event;
      l = l.listeners;
      e: {
        var f = void 0;
        if (n)
          for (var x = l.length - 1; 0 <= x; x--) {
            var w = l[x],
              j = w.instance,
              B = w.currentTarget;
            if (((w = w.listener), j !== f && u.isPropagationStopped()))
              break e;
            ((f = w), (u.currentTarget = B));
            try {
              f(u);
            } catch (q) {
              Fr(q);
            }
            ((u.currentTarget = null), (f = j));
          }
        else
          for (x = 0; x < l.length; x++) {
            if (
              ((w = l[x]),
              (j = w.instance),
              (B = w.currentTarget),
              (w = w.listener),
              j !== f && u.isPropagationStopped())
            )
              break e;
            ((f = w), (u.currentTarget = B));
            try {
              f(u);
            } catch (q) {
              Fr(q);
            }
            ((u.currentTarget = null), (f = j));
          }
      }
    }
  }
  function ye(e, n) {
    var a = n[ho];
    a === void 0 && (a = n[ho] = new Set());
    var l = e + "__bubble";
    a.has(l) || (Vp(n, e, 2, !1), a.add(l));
  }
  function tu(e, n, a) {
    var l = 0;
    (n && (l |= 4), Vp(a, e, l, n));
  }
  var ll = "_reactListening" + Math.random().toString(36).slice(2);
  function nu(e) {
    if (!e[ll]) {
      ((e[ll] = !0),
        Df.forEach(function (a) {
          a !== "selectionchange" && (S2.has(a) || tu(a, !1, e), tu(a, !0, e));
        }));
      var n = e.nodeType === 9 ? e : e.ownerDocument;
      n === null || n[ll] || ((n[ll] = !0), tu("selectionchange", !1, n));
    }
  }
  function Vp(e, n, a, l) {
    switch (o0(n)) {
      case 2:
        var u = Z2;
        break;
      case 8:
        u = Q2;
        break;
      default:
        u = gu;
    }
    ((a = u.bind(null, n, a, e)),
      (u = void 0),
      !Mo ||
        (n !== "touchstart" && n !== "touchmove" && n !== "wheel") ||
        (u = !0),
      l
        ? u !== void 0
          ? e.addEventListener(n, a, { capture: !0, passive: u })
          : e.addEventListener(n, a, !0)
        : u !== void 0
          ? e.addEventListener(n, a, { passive: u })
          : e.addEventListener(n, a, !1));
  }
  function iu(e, n, a, l, u) {
    var f = l;
    if ((n & 1) === 0 && (n & 2) === 0 && l !== null)
      e: for (;;) {
        if (l === null) return;
        var x = l.tag;
        if (x === 3 || x === 4) {
          var w = l.stateNode.containerInfo;
          if (w === u) break;
          if (x === 4)
            for (x = l.return; x !== null; ) {
              var j = x.tag;
              if ((j === 3 || j === 4) && x.stateNode.containerInfo === u)
                return;
              x = x.return;
            }
          for (; w !== null; ) {
            if (((x = Bi(w)), x === null)) return;
            if (((j = x.tag), j === 5 || j === 6 || j === 26 || j === 27)) {
              l = f = x;
              continue e;
            }
            w = w.parentNode;
          }
        }
        l = l.return;
      }
    If(function () {
      var B = f,
        q = So(a),
        X = [];
      e: {
        var V = xh.get(e);
        if (V !== void 0) {
          var _ = wr,
            ce = e;
          switch (e) {
            case "keypress":
              if (xr(a) === 0) break e;
            case "keydown":
            case "keyup":
              _ = gx;
              break;
            case "focusin":
              ((ce = "focus"), (_ = Co));
              break;
            case "focusout":
              ((ce = "blur"), (_ = Co));
              break;
            case "beforeblur":
            case "afterblur":
              _ = Co;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              _ = Kf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              _ = ax;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              _ = xx;
              break;
            case ph:
            case gh:
            case vh:
              _ = lx;
              break;
            case yh:
              _ = wx;
              break;
            case "scroll":
            case "scrollend":
              _ = nx;
              break;
            case "wheel":
              _ = Tx;
              break;
            case "copy":
            case "cut":
            case "paste":
              _ = cx;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              _ = Qf;
              break;
            case "toggle":
            case "beforetoggle":
              _ = Ex;
          }
          var re = (n & 4) !== 0,
            Ne = !re && (e === "scroll" || e === "scrollend"),
            P = re ? (V !== null ? V + "Capture" : null) : V;
          re = [];
          for (var N = B, k; N !== null; ) {
            var Y = N;
            if (
              ((k = Y.stateNode),
              (Y = Y.tag),
              (Y !== 5 && Y !== 26 && Y !== 27) ||
                k === null ||
                P === null ||
                ((Y = _a(N, P)), Y != null && re.push(ws(N, Y, k))),
              Ne)
            )
              break;
            N = N.return;
          }
          0 < re.length &&
            ((V = new _(V, ce, null, a, q)),
            X.push({ event: V, listeners: re }));
        }
      }
      if ((n & 7) === 0) {
        e: {
          if (
            ((V = e === "mouseover" || e === "pointerover"),
            (_ = e === "mouseout" || e === "pointerout"),
            V &&
              a !== wo &&
              (ce = a.relatedTarget || a.fromElement) &&
              (Bi(ce) || ce[ki]))
          )
            break e;
          if (
            (_ || V) &&
            ((V =
              q.window === q
                ? q
                : (V = q.ownerDocument)
                  ? V.defaultView || V.parentWindow
                  : window),
            _
              ? ((ce = a.relatedTarget || a.toElement),
                (_ = B),
                (ce = ce ? Bi(ce) : null),
                ce !== null &&
                  ((Ne = c(ce)),
                  (re = ce.tag),
                  ce !== Ne || (re !== 5 && re !== 27 && re !== 6)) &&
                  (ce = null))
              : ((_ = null), (ce = B)),
            _ !== ce)
          ) {
            if (
              ((re = Kf),
              (Y = "onMouseLeave"),
              (P = "onMouseEnter"),
              (N = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((re = Qf),
                (Y = "onPointerLeave"),
                (P = "onPointerEnter"),
                (N = "pointer")),
              (Ne = _ == null ? V : Va(_)),
              (k = ce == null ? V : Va(ce)),
              (V = new re(Y, N + "leave", _, a, q)),
              (V.target = Ne),
              (V.relatedTarget = k),
              (Y = null),
              Bi(q) === B &&
                ((re = new re(P, N + "enter", ce, a, q)),
                (re.target = k),
                (re.relatedTarget = Ne),
                (Y = re)),
              (Ne = Y),
              _ && ce)
            )
              t: {
                for (re = _, P = ce, N = 0, k = re; k; k = va(k)) N++;
                for (k = 0, Y = P; Y; Y = va(Y)) k++;
                for (; 0 < N - k; ) ((re = va(re)), N--);
                for (; 0 < k - N; ) ((P = va(P)), k--);
                for (; N--; ) {
                  if (re === P || (P !== null && re === P.alternate)) break t;
                  ((re = va(re)), (P = va(P)));
                }
                re = null;
              }
            else re = null;
            (_ !== null && _p(X, V, _, re, !1),
              ce !== null && Ne !== null && _p(X, Ne, ce, re, !0));
          }
        }
        e: {
          if (
            ((V = B ? Va(B) : window),
            (_ = V.nodeName && V.nodeName.toLowerCase()),
            _ === "select" || (_ === "input" && V.type === "file"))
          )
            var ie = ah;
          else if (nh(V))
            if (sh) ie = Lx;
            else {
              ie = Px;
              var ge = Ox;
            }
          else
            ((_ = V.nodeName),
              !_ ||
              _.toLowerCase() !== "input" ||
              (V.type !== "checkbox" && V.type !== "radio")
                ? B && bo(B.elementType) && (ie = ah)
                : (ie = zx));
          if (ie && (ie = ie(e, B))) {
            ih(X, ie, a, q);
            break e;
          }
          (ge && ge(e, V, B),
            e === "focusout" &&
              B &&
              V.type === "number" &&
              B.memoizedProps.value != null &&
              xo(V, "number", V.value));
        }
        switch (((ge = B ? Va(B) : window), e)) {
          case "focusin":
            (nh(ge) || ge.contentEditable === "true") &&
              ((Fi = ge), (zo = B), (Fa = null));
            break;
          case "focusout":
            Fa = zo = Fi = null;
            break;
          case "mousedown":
            Lo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Lo = !1), hh(X, a, q));
            break;
          case "selectionchange":
            if (Bx) break;
          case "keydown":
          case "keyup":
            hh(X, a, q);
        }
        var se;
        if (Ro)
          e: {
            switch (e) {
              case "compositionstart":
                var le = "onCompositionStart";
                break e;
              case "compositionend":
                le = "onCompositionEnd";
                break e;
              case "compositionupdate":
                le = "onCompositionUpdate";
                break e;
            }
            le = void 0;
          }
        else
          Xi
            ? eh(e, a) && (le = "onCompositionEnd")
            : e === "keydown" &&
              a.keyCode === 229 &&
              (le = "onCompositionStart");
        (le &&
          (Wf &&
            a.locale !== "ko" &&
            (Xi || le !== "onCompositionStart"
              ? le === "onCompositionEnd" && Xi && (se = Xf())
              : ((zn = q),
                (Eo = "value" in zn ? zn.value : zn.textContent),
                (Xi = !0))),
          (ge = ol(B, le)),
          0 < ge.length &&
            ((le = new Zf(le, e, null, a, q)),
            X.push({ event: le, listeners: ge }),
            se
              ? (le.data = se)
              : ((se = th(a)), se !== null && (le.data = se)))),
          (se = jx ? Cx(e, a) : Nx(e, a)) &&
            ((le = ol(B, "onBeforeInput")),
            0 < le.length &&
              ((ge = new Zf("onBeforeInput", "beforeinput", null, a, q)),
              X.push({ event: ge, listeners: le }),
              (ge.data = se))),
          x2(X, e, B, a, q));
      }
      Bp(X, n);
    });
  }
  function ws(e, n, a) {
    return { instance: e, listener: n, currentTarget: a };
  }
  function ol(e, n) {
    for (var a = n + "Capture", l = []; e !== null; ) {
      var u = e,
        f = u.stateNode;
      if (
        ((u = u.tag),
        (u !== 5 && u !== 26 && u !== 27) ||
          f === null ||
          ((u = _a(e, a)),
          u != null && l.unshift(ws(e, u, f)),
          (u = _a(e, n)),
          u != null && l.push(ws(e, u, f))),
        e.tag === 3)
      )
        return l;
      e = e.return;
    }
    return [];
  }
  function va(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function _p(e, n, a, l, u) {
    for (var f = n._reactName, x = []; a !== null && a !== l; ) {
      var w = a,
        j = w.alternate,
        B = w.stateNode;
      if (((w = w.tag), j !== null && j === l)) break;
      ((w !== 5 && w !== 26 && w !== 27) ||
        B === null ||
        ((j = B),
        u
          ? ((B = _a(a, f)), B != null && x.unshift(ws(a, B, j)))
          : u || ((B = _a(a, f)), B != null && x.push(ws(a, B, j)))),
        (a = a.return));
    }
    x.length !== 0 && e.push({ event: n, listeners: x });
  }
  var T2 = /\r\n?/g,
    M2 = /\u0000|\uFFFD/g;
  function Up(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        T2,
        `
`,
      )
      .replace(M2, "");
  }
  function Hp(e, n) {
    return ((n = Up(n)), Up(e) === n);
  }
  function cl() {}
  function Ce(e, n, a, l, u, f) {
    switch (a) {
      case "children":
        typeof l == "string"
          ? n === "body" || (n === "textarea" && l === "") || qi(e, l)
          : (typeof l == "number" || typeof l == "bigint") &&
            n !== "body" &&
            qi(e, "" + l);
        break;
      case "className":
        mr(e, "class", l);
        break;
      case "tabIndex":
        mr(e, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        mr(e, a, l);
        break;
      case "style":
        qf(e, l, f);
        break;
      case "data":
        if (n !== "object") {
          mr(e, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (n !== "a" || a !== "href")) {
          e.removeAttribute(a);
          break;
        }
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "symbol" ||
          typeof l == "boolean"
        ) {
          e.removeAttribute(a);
          break;
        }
        ((l = vr("" + l)), e.setAttribute(a, l));
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          e.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof f == "function" &&
            (a === "formAction"
              ? (n !== "input" && Ce(e, n, "name", u.name, u, null),
                Ce(e, n, "formEncType", u.formEncType, u, null),
                Ce(e, n, "formMethod", u.formMethod, u, null),
                Ce(e, n, "formTarget", u.formTarget, u, null))
              : (Ce(e, n, "encType", u.encType, u, null),
                Ce(e, n, "method", u.method, u, null),
                Ce(e, n, "target", u.target, u, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          e.removeAttribute(a);
          break;
        }
        ((l = vr("" + l)), e.setAttribute(a, l));
        break;
      case "onClick":
        l != null && (e.onclick = cl);
        break;
      case "onScroll":
        l != null && ye("scroll", e);
        break;
      case "onScrollEnd":
        l != null && ye("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(r(61));
          if (((a = l.__html), a != null)) {
            if (u.children != null) throw Error(r(60));
            e.innerHTML = a;
          }
        }
        break;
      case "multiple":
        e.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        e.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          l == null ||
          typeof l == "function" ||
          typeof l == "boolean" ||
          typeof l == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((a = vr("" + l)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol"
          ? e.setAttribute(a, "" + l)
          : e.removeAttribute(a);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        l && typeof l != "function" && typeof l != "symbol"
          ? e.setAttribute(a, "")
          : e.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0
          ? e.setAttribute(a, "")
          : l !== !1 &&
              l != null &&
              typeof l != "function" &&
              typeof l != "symbol"
            ? e.setAttribute(a, l)
            : e.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null &&
        typeof l != "function" &&
        typeof l != "symbol" &&
        !isNaN(l) &&
        1 <= l
          ? e.setAttribute(a, l)
          : e.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l)
          ? e.removeAttribute(a)
          : e.setAttribute(a, l);
        break;
      case "popover":
        (ye("beforetoggle", e), ye("toggle", e), hr(e, "popover", l));
        break;
      case "xlinkActuate":
        on(e, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
        break;
      case "xlinkArcrole":
        on(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
        break;
      case "xlinkRole":
        on(e, "http://www.w3.org/1999/xlink", "xlink:role", l);
        break;
      case "xlinkShow":
        on(e, "http://www.w3.org/1999/xlink", "xlink:show", l);
        break;
      case "xlinkTitle":
        on(e, "http://www.w3.org/1999/xlink", "xlink:title", l);
        break;
      case "xlinkType":
        on(e, "http://www.w3.org/1999/xlink", "xlink:type", l);
        break;
      case "xmlBase":
        on(e, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
        break;
      case "xmlLang":
        on(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
        break;
      case "xmlSpace":
        on(e, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
        break;
      case "is":
        hr(e, "is", l);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < a.length) ||
          (a[0] !== "o" && a[0] !== "O") ||
          (a[1] !== "n" && a[1] !== "N")) &&
          ((a = ex.get(a) || a), hr(e, a, l));
    }
  }
  function au(e, n, a, l, u, f) {
    switch (a) {
      case "style":
        qf(e, l, f);
        break;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l)) throw Error(r(61));
          if (((a = l.__html), a != null)) {
            if (u.children != null) throw Error(r(60));
            e.innerHTML = a;
          }
        }
        break;
      case "children":
        typeof l == "string"
          ? qi(e, l)
          : (typeof l == "number" || typeof l == "bigint") && qi(e, "" + l);
        break;
      case "onScroll":
        l != null && ye("scroll", e);
        break;
      case "onScrollEnd":
        l != null && ye("scrollend", e);
        break;
      case "onClick":
        l != null && (e.onclick = cl);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Of.hasOwnProperty(a))
          e: {
            if (
              a[0] === "o" &&
              a[1] === "n" &&
              ((u = a.endsWith("Capture")),
              (n = a.slice(2, u ? a.length - 7 : void 0)),
              (f = e[ft] || null),
              (f = f != null ? f[a] : null),
              typeof f == "function" && e.removeEventListener(n, f, u),
              typeof l == "function")
            ) {
              (typeof f != "function" &&
                f !== null &&
                (a in e
                  ? (e[a] = null)
                  : e.hasAttribute(a) && e.removeAttribute(a)),
                e.addEventListener(n, l, u));
              break e;
            }
            a in e
              ? (e[a] = l)
              : l === !0
                ? e.setAttribute(a, "")
                : hr(e, a, l);
          }
    }
  }
  function it(e, n, a) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (ye("error", e), ye("load", e));
        var l = !1,
          u = !1,
          f;
        for (f in a)
          if (a.hasOwnProperty(f)) {
            var x = a[f];
            if (x != null)
              switch (f) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, n));
                default:
                  Ce(e, n, f, x, a, null);
              }
          }
        (u && Ce(e, n, "srcSet", a.srcSet, a, null),
          l && Ce(e, n, "src", a.src, a, null));
        return;
      case "input":
        ye("invalid", e);
        var w = (f = x = u = null),
          j = null,
          B = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var q = a[l];
            if (q != null)
              switch (l) {
                case "name":
                  u = q;
                  break;
                case "type":
                  x = q;
                  break;
                case "checked":
                  j = q;
                  break;
                case "defaultChecked":
                  B = q;
                  break;
                case "value":
                  f = q;
                  break;
                case "defaultValue":
                  w = q;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (q != null) throw Error(r(137, n));
                  break;
                default:
                  Ce(e, n, l, q, a, null);
              }
          }
        (_f(e, f, w, j, B, x, u, !1), pr(e));
        return;
      case "select":
        (ye("invalid", e), (l = x = f = null));
        for (u in a)
          if (a.hasOwnProperty(u) && ((w = a[u]), w != null))
            switch (u) {
              case "value":
                f = w;
                break;
              case "defaultValue":
                x = w;
                break;
              case "multiple":
                l = w;
              default:
                Ce(e, n, u, w, a, null);
            }
        ((n = f),
          (a = x),
          (e.multiple = !!l),
          n != null ? Gi(e, !!l, n, !1) : a != null && Gi(e, !!l, a, !0));
        return;
      case "textarea":
        (ye("invalid", e), (f = u = l = null));
        for (x in a)
          if (a.hasOwnProperty(x) && ((w = a[x]), w != null))
            switch (x) {
              case "value":
                l = w;
                break;
              case "defaultValue":
                u = w;
                break;
              case "children":
                f = w;
                break;
              case "dangerouslySetInnerHTML":
                if (w != null) throw Error(r(91));
                break;
              default:
                Ce(e, n, x, w, a, null);
            }
        (Hf(e, l, u, f), pr(e));
        return;
      case "option":
        for (j in a)
          if (a.hasOwnProperty(j) && ((l = a[j]), l != null))
            switch (j) {
              case "selected":
                e.selected =
                  l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Ce(e, n, j, l, a, null);
            }
        return;
      case "dialog":
        (ye("beforetoggle", e),
          ye("toggle", e),
          ye("cancel", e),
          ye("close", e));
        break;
      case "iframe":
      case "object":
        ye("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < bs.length; l++) ye(bs[l], e);
        break;
      case "image":
        (ye("error", e), ye("load", e));
        break;
      case "details":
        ye("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (ye("error", e), ye("load", e));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (B in a)
          if (a.hasOwnProperty(B) && ((l = a[B]), l != null))
            switch (B) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, n));
              default:
                Ce(e, n, B, l, a, null);
            }
        return;
      default:
        if (bo(n)) {
          for (q in a)
            a.hasOwnProperty(q) &&
              ((l = a[q]), l !== void 0 && au(e, n, q, l, a, void 0));
          return;
        }
    }
    for (w in a)
      a.hasOwnProperty(w) && ((l = a[w]), l != null && Ce(e, n, w, l, a, null));
  }
  function E2(e, n, a, l) {
    switch (n) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null,
          f = null,
          x = null,
          w = null,
          j = null,
          B = null,
          q = null;
        for (_ in a) {
          var X = a[_];
          if (a.hasOwnProperty(_) && X != null)
            switch (_) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                j = X;
              default:
                l.hasOwnProperty(_) || Ce(e, n, _, null, l, X);
            }
        }
        for (var V in l) {
          var _ = l[V];
          if (((X = a[V]), l.hasOwnProperty(V) && (_ != null || X != null)))
            switch (V) {
              case "type":
                f = _;
                break;
              case "name":
                u = _;
                break;
              case "checked":
                B = _;
                break;
              case "defaultChecked":
                q = _;
                break;
              case "value":
                x = _;
                break;
              case "defaultValue":
                w = _;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null) throw Error(r(137, n));
                break;
              default:
                _ !== X && Ce(e, n, V, _, l, X);
            }
        }
        yo(e, x, w, j, B, q, f, u);
        return;
      case "select":
        _ = x = w = V = null;
        for (f in a)
          if (((j = a[f]), a.hasOwnProperty(f) && j != null))
            switch (f) {
              case "value":
                break;
              case "multiple":
                _ = j;
              default:
                l.hasOwnProperty(f) || Ce(e, n, f, null, l, j);
            }
        for (u in l)
          if (
            ((f = l[u]),
            (j = a[u]),
            l.hasOwnProperty(u) && (f != null || j != null))
          )
            switch (u) {
              case "value":
                V = f;
                break;
              case "defaultValue":
                w = f;
                break;
              case "multiple":
                x = f;
              default:
                f !== j && Ce(e, n, u, f, l, j);
            }
        ((n = w),
          (a = x),
          (l = _),
          V != null
            ? Gi(e, !!a, V, !1)
            : !!l != !!a &&
              (n != null ? Gi(e, !!a, n, !0) : Gi(e, !!a, a ? [] : "", !1)));
        return;
      case "textarea":
        _ = V = null;
        for (w in a)
          if (
            ((u = a[w]),
            a.hasOwnProperty(w) && u != null && !l.hasOwnProperty(w))
          )
            switch (w) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ce(e, n, w, null, l, u);
            }
        for (x in l)
          if (
            ((u = l[x]),
            (f = a[x]),
            l.hasOwnProperty(x) && (u != null || f != null))
          )
            switch (x) {
              case "value":
                V = u;
                break;
              case "defaultValue":
                _ = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== f && Ce(e, n, x, u, l, f);
            }
        Uf(e, V, _);
        return;
      case "option":
        for (var ce in a)
          if (
            ((V = a[ce]),
            a.hasOwnProperty(ce) && V != null && !l.hasOwnProperty(ce))
          )
            switch (ce) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ce(e, n, ce, null, l, V);
            }
        for (j in l)
          if (
            ((V = l[j]),
            (_ = a[j]),
            l.hasOwnProperty(j) && V !== _ && (V != null || _ != null))
          )
            switch (j) {
              case "selected":
                e.selected =
                  V && typeof V != "function" && typeof V != "symbol";
                break;
              default:
                Ce(e, n, j, V, l, _);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var re in a)
          ((V = a[re]),
            a.hasOwnProperty(re) &&
              V != null &&
              !l.hasOwnProperty(re) &&
              Ce(e, n, re, null, l, V));
        for (B in l)
          if (
            ((V = l[B]),
            (_ = a[B]),
            l.hasOwnProperty(B) && V !== _ && (V != null || _ != null))
          )
            switch (B) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (V != null) throw Error(r(137, n));
                break;
              default:
                Ce(e, n, B, V, l, _);
            }
        return;
      default:
        if (bo(n)) {
          for (var Ne in a)
            ((V = a[Ne]),
              a.hasOwnProperty(Ne) &&
                V !== void 0 &&
                !l.hasOwnProperty(Ne) &&
                au(e, n, Ne, void 0, l, V));
          for (q in l)
            ((V = l[q]),
              (_ = a[q]),
              !l.hasOwnProperty(q) ||
                V === _ ||
                (V === void 0 && _ === void 0) ||
                au(e, n, q, V, l, _));
          return;
        }
    }
    for (var P in a)
      ((V = a[P]),
        a.hasOwnProperty(P) &&
          V != null &&
          !l.hasOwnProperty(P) &&
          Ce(e, n, P, null, l, V));
    for (X in l)
      ((V = l[X]),
        (_ = a[X]),
        !l.hasOwnProperty(X) ||
          V === _ ||
          (V == null && _ == null) ||
          Ce(e, n, X, V, l, _));
  }
  var su = null,
    ru = null;
  function ul(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Gp(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function qp(e, n) {
    if (e === 0)
      switch (n) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && n === "foreignObject" ? 0 : e;
  }
  function lu(e, n) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof n.children == "string" ||
      typeof n.children == "number" ||
      typeof n.children == "bigint" ||
      (typeof n.dangerouslySetInnerHTML == "object" &&
        n.dangerouslySetInnerHTML !== null &&
        n.dangerouslySetInnerHTML.__html != null)
    );
  }
  var ou = null;
  function A2() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === ou
        ? !1
        : ((ou = e), !0)
      : ((ou = null), !1);
  }
  var Yp = typeof setTimeout == "function" ? setTimeout : void 0,
    j2 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Ip = typeof Promise == "function" ? Promise : void 0,
    C2 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Ip < "u"
          ? function (e) {
              return Ip.resolve(null).then(e).catch(N2);
            }
          : Yp;
  function N2(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function Qn(e) {
    return e === "head";
  }
  function Xp(e, n) {
    var a = n,
      l = 0,
      u = 0;
    do {
      var f = a.nextSibling;
      if ((e.removeChild(a), f && f.nodeType === 8))
        if (((a = f.data), a === "/$")) {
          if (0 < l && 8 > l) {
            a = l;
            var x = e.ownerDocument;
            if ((a & 1 && Ss(x.documentElement), a & 2 && Ss(x.body), a & 4))
              for (a = x.head, Ss(a), x = a.firstChild; x; ) {
                var w = x.nextSibling,
                  j = x.nodeName;
                (x[Ba] ||
                  j === "SCRIPT" ||
                  j === "STYLE" ||
                  (j === "LINK" && x.rel.toLowerCase() === "stylesheet") ||
                  a.removeChild(x),
                  (x = w));
              }
          }
          if (u === 0) {
            (e.removeChild(f), Rs(n));
            return;
          }
          u--;
        } else
          a === "$" || a === "$?" || a === "$!"
            ? u++
            : (l = a.charCodeAt(0) - 48);
      else l = 0;
      a = f;
    } while (a);
    Rs(n);
  }
  function cu(e) {
    var n = e.firstChild;
    for (n && n.nodeType === 10 && (n = n.nextSibling); n; ) {
      var a = n;
      switch (((n = n.nextSibling), a.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (cu(a), mo(a));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(a);
    }
  }
  function R2(e, n, a, l) {
    for (; e.nodeType === 1; ) {
      var u = a;
      if (e.nodeName.toLowerCase() !== n.toLowerCase()) {
        if (!l && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (l) {
        if (!e[Ba])
          switch (n) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((f = e.getAttribute("rel")),
                f === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                f !== u.rel ||
                e.getAttribute("href") !==
                  (u.href == null || u.href === "" ? null : u.href) ||
                e.getAttribute("crossorigin") !==
                  (u.crossOrigin == null ? null : u.crossOrigin) ||
                e.getAttribute("title") !== (u.title == null ? null : u.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((f = e.getAttribute("src")),
                (f !== (u.src == null ? null : u.src) ||
                  e.getAttribute("type") !== (u.type == null ? null : u.type) ||
                  e.getAttribute("crossorigin") !==
                    (u.crossOrigin == null ? null : u.crossOrigin)) &&
                  f &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (n === "input" && e.type === "hidden") {
        var f = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === f) return e;
      } else return e;
      if (((e = Yt(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function D2(e, n, a) {
    if (n === "") return null;
    for (; e.nodeType !== 3; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !a) ||
        ((e = Yt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function uu(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState === "complete")
    );
  }
  function O2(e, n) {
    var a = e.ownerDocument;
    if (e.data !== "$?" || a.readyState === "complete") n();
    else {
      var l = function () {
        (n(), a.removeEventListener("DOMContentLoaded", l));
      };
      (a.addEventListener("DOMContentLoaded", l), (e._reactRetry = l));
    }
  }
  function Yt(e) {
    for (; e != null; e = e.nextSibling) {
      var n = e.nodeType;
      if (n === 1 || n === 3) break;
      if (n === 8) {
        if (
          ((n = e.data),
          n === "$" || n === "$!" || n === "$?" || n === "F!" || n === "F")
        )
          break;
        if (n === "/$") return null;
      }
    }
    return e;
  }
  var du = null;
  function Fp(e) {
    e = e.previousSibling;
    for (var n = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?") {
          if (n === 0) return e;
          n--;
        } else a === "/$" && n++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Kp(e, n, a) {
    switch (((n = ul(a)), e)) {
      case "html":
        if (((e = n.documentElement), !e)) throw Error(r(452));
        return e;
      case "head":
        if (((e = n.head), !e)) throw Error(r(453));
        return e;
      case "body":
        if (((e = n.body), !e)) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function Ss(e) {
    for (var n = e.attributes; n.length; ) e.removeAttributeNode(n[0]);
    mo(e);
  }
  var Bt = new Map(),
    Zp = new Set();
  function dl(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument;
  }
  var Sn = K.d;
  K.d = { f: P2, r: z2, D: L2, C: k2, L: B2, m: V2, X: U2, S: _2, M: H2 };
  function P2() {
    var e = Sn.f(),
      n = nl();
    return e || n;
  }
  function z2(e) {
    var n = Vi(e);
    n !== null && n.tag === 5 && n.type === "form" ? pm(n) : Sn.r(e);
  }
  var ya = typeof document > "u" ? null : document;
  function Qp(e, n, a) {
    var l = ya;
    if (l && typeof n == "string" && n) {
      var u = Rt(n);
      ((u = 'link[rel="' + e + '"][href="' + u + '"]'),
        typeof a == "string" && (u += '[crossorigin="' + a + '"]'),
        Zp.has(u) ||
          (Zp.add(u),
          (e = { rel: e, crossOrigin: a, href: n }),
          l.querySelector(u) === null &&
            ((n = l.createElement("link")),
            it(n, "link", e),
            We(n),
            l.head.appendChild(n))));
    }
  }
  function L2(e) {
    (Sn.D(e), Qp("dns-prefetch", e, null));
  }
  function k2(e, n) {
    (Sn.C(e, n), Qp("preconnect", e, n));
  }
  function B2(e, n, a) {
    Sn.L(e, n, a);
    var l = ya;
    if (l && e && n) {
      var u = 'link[rel="preload"][as="' + Rt(n) + '"]';
      n === "image" && a && a.imageSrcSet
        ? ((u += '[imagesrcset="' + Rt(a.imageSrcSet) + '"]'),
          typeof a.imageSizes == "string" &&
            (u += '[imagesizes="' + Rt(a.imageSizes) + '"]'))
        : (u += '[href="' + Rt(e) + '"]');
      var f = u;
      switch (n) {
        case "style":
          f = xa(e);
          break;
        case "script":
          f = ba(e);
      }
      Bt.has(f) ||
        ((e = v(
          {
            rel: "preload",
            href: n === "image" && a && a.imageSrcSet ? void 0 : e,
            as: n,
          },
          a,
        )),
        Bt.set(f, e),
        l.querySelector(u) !== null ||
          (n === "style" && l.querySelector(Ts(f))) ||
          (n === "script" && l.querySelector(Ms(f))) ||
          ((n = l.createElement("link")),
          it(n, "link", e),
          We(n),
          l.head.appendChild(n)));
    }
  }
  function V2(e, n) {
    Sn.m(e, n);
    var a = ya;
    if (a && e) {
      var l = n && typeof n.as == "string" ? n.as : "script",
        u =
          'link[rel="modulepreload"][as="' + Rt(l) + '"][href="' + Rt(e) + '"]',
        f = u;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          f = ba(e);
      }
      if (
        !Bt.has(f) &&
        ((e = v({ rel: "modulepreload", href: e }, n)),
        Bt.set(f, e),
        a.querySelector(u) === null)
      ) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(Ms(f))) return;
        }
        ((l = a.createElement("link")),
          it(l, "link", e),
          We(l),
          a.head.appendChild(l));
      }
    }
  }
  function _2(e, n, a) {
    Sn.S(e, n, a);
    var l = ya;
    if (l && e) {
      var u = _i(l).hoistableStyles,
        f = xa(e);
      n = n || "default";
      var x = u.get(f);
      if (!x) {
        var w = { loading: 0, preload: null };
        if ((x = l.querySelector(Ts(f)))) w.loading = 5;
        else {
          ((e = v({ rel: "stylesheet", href: e, "data-precedence": n }, a)),
            (a = Bt.get(f)) && fu(e, a));
          var j = (x = l.createElement("link"));
          (We(j),
            it(j, "link", e),
            (j._p = new Promise(function (B, q) {
              ((j.onload = B), (j.onerror = q));
            })),
            j.addEventListener("load", function () {
              w.loading |= 1;
            }),
            j.addEventListener("error", function () {
              w.loading |= 2;
            }),
            (w.loading |= 4),
            fl(x, n, l));
        }
        ((x = { type: "stylesheet", instance: x, count: 1, state: w }),
          u.set(f, x));
      }
    }
  }
  function U2(e, n) {
    Sn.X(e, n);
    var a = ya;
    if (a && e) {
      var l = _i(a).hoistableScripts,
        u = ba(e),
        f = l.get(u);
      f ||
        ((f = a.querySelector(Ms(u))),
        f ||
          ((e = v({ src: e, async: !0 }, n)),
          (n = Bt.get(u)) && hu(e, n),
          (f = a.createElement("script")),
          We(f),
          it(f, "link", e),
          a.head.appendChild(f)),
        (f = { type: "script", instance: f, count: 1, state: null }),
        l.set(u, f));
    }
  }
  function H2(e, n) {
    Sn.M(e, n);
    var a = ya;
    if (a && e) {
      var l = _i(a).hoistableScripts,
        u = ba(e),
        f = l.get(u);
      f ||
        ((f = a.querySelector(Ms(u))),
        f ||
          ((e = v({ src: e, async: !0, type: "module" }, n)),
          (n = Bt.get(u)) && hu(e, n),
          (f = a.createElement("script")),
          We(f),
          it(f, "link", e),
          a.head.appendChild(f)),
        (f = { type: "script", instance: f, count: 1, state: null }),
        l.set(u, f));
    }
  }
  function Wp(e, n, a, l) {
    var u = (u = fe.current) ? dl(u) : null;
    if (!u) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string"
          ? ((n = xa(a.href)),
            (a = _i(u).hoistableStyles),
            (l = a.get(n)),
            l ||
              ((l = { type: "style", instance: null, count: 0, state: null }),
              a.set(n, l)),
            l)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          a.rel === "stylesheet" &&
          typeof a.href == "string" &&
          typeof a.precedence == "string"
        ) {
          e = xa(a.href);
          var f = _i(u).hoistableStyles,
            x = f.get(e);
          if (
            (x ||
              ((u = u.ownerDocument || u),
              (x = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              f.set(e, x),
              (f = u.querySelector(Ts(e))) &&
                !f._p &&
                ((x.instance = f), (x.state.loading = 5)),
              Bt.has(e) ||
                ((a = {
                  rel: "preload",
                  as: "style",
                  href: a.href,
                  crossOrigin: a.crossOrigin,
                  integrity: a.integrity,
                  media: a.media,
                  hrefLang: a.hrefLang,
                  referrerPolicy: a.referrerPolicy,
                }),
                Bt.set(e, a),
                f || G2(u, e, a, x.state))),
            n && l === null)
          )
            throw Error(r(528, ""));
          return x;
        }
        if (n && l !== null) throw Error(r(529, ""));
        return null;
      case "script":
        return (
          (n = a.async),
          (a = a.src),
          typeof a == "string" &&
          n &&
          typeof n != "function" &&
          typeof n != "symbol"
            ? ((n = ba(a)),
              (a = _i(u).hoistableScripts),
              (l = a.get(n)),
              l ||
                ((l = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                a.set(n, l)),
              l)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(r(444, e));
    }
  }
  function xa(e) {
    return 'href="' + Rt(e) + '"';
  }
  function Ts(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function $p(e) {
    return v({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function G2(e, n, a, l) {
    e.querySelector('link[rel="preload"][as="style"][' + n + "]")
      ? (l.loading = 1)
      : ((n = e.createElement("link")),
        (l.preload = n),
        n.addEventListener("load", function () {
          return (l.loading |= 1);
        }),
        n.addEventListener("error", function () {
          return (l.loading |= 2);
        }),
        it(n, "link", a),
        We(n),
        e.head.appendChild(n));
  }
  function ba(e) {
    return '[src="' + Rt(e) + '"]';
  }
  function Ms(e) {
    return "script[async]" + e;
  }
  function Jp(e, n, a) {
    if ((n.count++, n.instance === null))
      switch (n.type) {
        case "style":
          var l = e.querySelector('style[data-href~="' + Rt(a.href) + '"]');
          if (l) return ((n.instance = l), We(l), l);
          var u = v({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null,
          });
          return (
            (l = (e.ownerDocument || e).createElement("style")),
            We(l),
            it(l, "style", u),
            fl(l, a.precedence, e),
            (n.instance = l)
          );
        case "stylesheet":
          u = xa(a.href);
          var f = e.querySelector(Ts(u));
          if (f) return ((n.state.loading |= 4), (n.instance = f), We(f), f);
          ((l = $p(a)),
            (u = Bt.get(u)) && fu(l, u),
            (f = (e.ownerDocument || e).createElement("link")),
            We(f));
          var x = f;
          return (
            (x._p = new Promise(function (w, j) {
              ((x.onload = w), (x.onerror = j));
            })),
            it(f, "link", l),
            (n.state.loading |= 4),
            fl(f, a.precedence, e),
            (n.instance = f)
          );
        case "script":
          return (
            (f = ba(a.src)),
            (u = e.querySelector(Ms(f)))
              ? ((n.instance = u), We(u), u)
              : ((l = a),
                (u = Bt.get(f)) && ((l = v({}, a)), hu(l, u)),
                (e = e.ownerDocument || e),
                (u = e.createElement("script")),
                We(u),
                it(u, "link", l),
                e.head.appendChild(u),
                (n.instance = u))
          );
        case "void":
          return null;
        default:
          throw Error(r(443, n.type));
      }
    else
      n.type === "stylesheet" &&
        (n.state.loading & 4) === 0 &&
        ((l = n.instance), (n.state.loading |= 4), fl(l, a.precedence, e));
    return n.instance;
  }
  function fl(e, n, a) {
    for (
      var l = a.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        u = l.length ? l[l.length - 1] : null,
        f = u,
        x = 0;
      x < l.length;
      x++
    ) {
      var w = l[x];
      if (w.dataset.precedence === n) f = w;
      else if (f !== u) break;
    }
    f
      ? f.parentNode.insertBefore(e, f.nextSibling)
      : ((n = a.nodeType === 9 ? a.head : a), n.insertBefore(e, n.firstChild));
  }
  function fu(e, n) {
    (e.crossOrigin == null && (e.crossOrigin = n.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy),
      e.title == null && (e.title = n.title));
  }
  function hu(e, n) {
    (e.crossOrigin == null && (e.crossOrigin = n.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = n.referrerPolicy),
      e.integrity == null && (e.integrity = n.integrity));
  }
  var hl = null;
  function e0(e, n, a) {
    if (hl === null) {
      var l = new Map(),
        u = (hl = new Map());
      u.set(a, l);
    } else ((u = hl), (l = u.get(a)), l || ((l = new Map()), u.set(a, l)));
    if (l.has(e)) return l;
    for (
      l.set(e, null), a = a.getElementsByTagName(e), u = 0;
      u < a.length;
      u++
    ) {
      var f = a[u];
      if (
        !(
          f[Ba] ||
          f[st] ||
          (e === "link" && f.getAttribute("rel") === "stylesheet")
        ) &&
        f.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var x = f.getAttribute(n) || "";
        x = e + x;
        var w = l.get(x);
        w ? w.push(f) : l.set(x, [f]);
      }
    }
    return l;
  }
  function t0(e, n, a) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        a,
        n === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function q2(e, n, a) {
    if (a === 1 || n.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof n.precedence != "string" ||
          typeof n.href != "string" ||
          n.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof n.rel != "string" ||
          typeof n.href != "string" ||
          n.href === "" ||
          n.onLoad ||
          n.onError
        )
          break;
        switch (n.rel) {
          case "stylesheet":
            return (
              (e = n.disabled),
              typeof n.precedence == "string" && e == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          n.async &&
          typeof n.async != "function" &&
          typeof n.async != "symbol" &&
          !n.onLoad &&
          !n.onError &&
          n.src &&
          typeof n.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function n0(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  var Es = null;
  function Y2() {}
  function I2(e, n, a) {
    if (Es === null) throw Error(r(475));
    var l = Es;
    if (
      n.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (n.state.loading & 4) === 0
    ) {
      if (n.instance === null) {
        var u = xa(a.href),
          f = e.querySelector(Ts(u));
        if (f) {
          ((e = f._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (l.count++, (l = ml.bind(l)), e.then(l, l)),
            (n.state.loading |= 4),
            (n.instance = f),
            We(f));
          return;
        }
        ((f = e.ownerDocument || e),
          (a = $p(a)),
          (u = Bt.get(u)) && fu(a, u),
          (f = f.createElement("link")),
          We(f));
        var x = f;
        ((x._p = new Promise(function (w, j) {
          ((x.onload = w), (x.onerror = j));
        })),
          it(f, "link", a),
          (n.instance = f));
      }
      (l.stylesheets === null && (l.stylesheets = new Map()),
        l.stylesheets.set(n, e),
        (e = n.state.preload) &&
          (n.state.loading & 3) === 0 &&
          (l.count++,
          (n = ml.bind(l)),
          e.addEventListener("load", n),
          e.addEventListener("error", n)));
    }
  }
  function X2() {
    if (Es === null) throw Error(r(475));
    var e = Es;
    return (
      e.stylesheets && e.count === 0 && mu(e, e.stylesheets),
      0 < e.count
        ? function (n) {
            var a = setTimeout(function () {
              if ((e.stylesheets && mu(e, e.stylesheets), e.unsuspend)) {
                var l = e.unsuspend;
                ((e.unsuspend = null), l());
              }
            }, 6e4);
            return (
              (e.unsuspend = n),
              function () {
                ((e.unsuspend = null), clearTimeout(a));
              }
            );
          }
        : null
    );
  }
  function ml() {
    if ((this.count--, this.count === 0)) {
      if (this.stylesheets) mu(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        ((this.unsuspend = null), e());
      }
    }
  }
  var pl = null;
  function mu(e, n) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (pl = new Map()),
        n.forEach(F2, e),
        (pl = null),
        ml.call(e)));
  }
  function F2(e, n) {
    if (!(n.state.loading & 4)) {
      var a = pl.get(e);
      if (a) var l = a.get(null);
      else {
        ((a = new Map()), pl.set(e, a));
        for (
          var u = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            f = 0;
          f < u.length;
          f++
        ) {
          var x = u[f];
          (x.nodeName === "LINK" || x.getAttribute("media") !== "not all") &&
            (a.set(x.dataset.precedence, x), (l = x));
        }
        l && a.set(null, l);
      }
      ((u = n.instance),
        (x = u.getAttribute("data-precedence")),
        (f = a.get(x) || l),
        f === l && a.set(null, u),
        a.set(x, u),
        this.count++,
        (l = ml.bind(this)),
        u.addEventListener("load", l),
        u.addEventListener("error", l),
        f
          ? f.parentNode.insertBefore(u, f.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(u, e.firstChild)),
        (n.state.loading |= 4));
    }
  }
  var As = {
    $$typeof: R,
    Provider: null,
    Consumer: null,
    _currentValue: W,
    _currentValue2: W,
    _threadCount: 0,
  };
  function K2(e, n, a, l, u, f, x, w) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = co(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = co(0)),
      (this.hiddenUpdates = co(null)),
      (this.identifierPrefix = l),
      (this.onUncaughtError = u),
      (this.onCaughtError = f),
      (this.onRecoverableError = x),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = w),
      (this.incompleteTransitions = new Map()));
  }
  function i0(e, n, a, l, u, f, x, w, j, B, q, X) {
    return (
      (e = new K2(e, n, a, x, w, j, B, X)),
      (n = 1),
      f === !0 && (n |= 24),
      (f = St(3, null, null, n)),
      (e.current = f),
      (f.stateNode = e),
      (n = Zo()),
      n.refCount++,
      (e.pooledCache = n),
      n.refCount++,
      (f.memoizedState = { element: l, isDehydrated: a, cache: n }),
      Jo(f),
      e
    );
  }
  function a0(e) {
    return e ? ((e = Wi), e) : Wi;
  }
  function s0(e, n, a, l, u, f) {
    ((u = a0(u)),
      l.context === null ? (l.context = u) : (l.pendingContext = u),
      (l = Bn(n)),
      (l.payload = { element: a }),
      (f = f === void 0 ? null : f),
      f !== null && (l.callback = f),
      (a = Vn(e, l, n)),
      a !== null && (jt(a, e, n), ns(a, e, n)));
  }
  function r0(e, n) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < n ? a : n;
    }
  }
  function pu(e, n) {
    (r0(e, n), (e = e.alternate) && r0(e, n));
  }
  function l0(e) {
    if (e.tag === 13) {
      var n = Qi(e, 67108864);
      (n !== null && jt(n, e, 67108864), pu(e, 67108864));
    }
  }
  var gl = !0;
  function Z2(e, n, a, l) {
    var u = L.T;
    L.T = null;
    var f = K.p;
    try {
      ((K.p = 2), gu(e, n, a, l));
    } finally {
      ((K.p = f), (L.T = u));
    }
  }
  function Q2(e, n, a, l) {
    var u = L.T;
    L.T = null;
    var f = K.p;
    try {
      ((K.p = 8), gu(e, n, a, l));
    } finally {
      ((K.p = f), (L.T = u));
    }
  }
  function gu(e, n, a, l) {
    if (gl) {
      var u = vu(l);
      if (u === null) (iu(e, n, l, vl, a), c0(e, l));
      else if ($2(u, e, n, a, l)) l.stopPropagation();
      else if ((c0(e, l), n & 4 && -1 < W2.indexOf(e))) {
        for (; u !== null; ) {
          var f = Vi(u);
          if (f !== null)
            switch (f.tag) {
              case 3:
                if (((f = f.stateNode), f.current.memoizedState.isDehydrated)) {
                  var x = ci(f.pendingLanes);
                  if (x !== 0) {
                    var w = f;
                    for (w.pendingLanes |= 2, w.entangledLanes |= 2; x; ) {
                      var j = 1 << (31 - bt(x));
                      ((w.entanglements[1] |= j), (x &= ~j));
                    }
                    ($t(f), (Ee & 6) === 0 && ((el = Ft() + 500), xs(0)));
                  }
                }
                break;
              case 13:
                ((w = Qi(f, 2)), w !== null && jt(w, f, 2), nl(), pu(f, 2));
            }
          if (((f = vu(l)), f === null && iu(e, n, l, vl, a), f === u)) break;
          u = f;
        }
        u !== null && l.stopPropagation();
      } else iu(e, n, l, null, a);
    }
  }
  function vu(e) {
    return ((e = So(e)), yu(e));
  }
  var vl = null;
  function yu(e) {
    if (((vl = null), (e = Bi(e)), e !== null)) {
      var n = c(e);
      if (n === null) e = null;
      else {
        var a = n.tag;
        if (a === 13) {
          if (((e = d(n)), e !== null)) return e;
          e = null;
        } else if (a === 3) {
          if (n.stateNode.current.memoizedState.isDehydrated)
            return n.tag === 3 ? n.stateNode.containerInfo : null;
          e = null;
        } else n !== e && (e = null);
      }
    }
    return ((vl = e), null);
  }
  function o0(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (ky()) {
          case Sf:
            return 2;
          case Tf:
            return 8;
          case cr:
          case By:
            return 32;
          case Mf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var xu = !1,
    Wn = null,
    $n = null,
    Jn = null,
    js = new Map(),
    Cs = new Map(),
    ei = [],
    W2 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function c0(e, n) {
    switch (e) {
      case "focusin":
      case "focusout":
        Wn = null;
        break;
      case "dragenter":
      case "dragleave":
        $n = null;
        break;
      case "mouseover":
      case "mouseout":
        Jn = null;
        break;
      case "pointerover":
      case "pointerout":
        js.delete(n.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Cs.delete(n.pointerId);
    }
  }
  function Ns(e, n, a, l, u, f) {
    return e === null || e.nativeEvent !== f
      ? ((e = {
          blockedOn: n,
          domEventName: a,
          eventSystemFlags: l,
          nativeEvent: f,
          targetContainers: [u],
        }),
        n !== null && ((n = Vi(n)), n !== null && l0(n)),
        e)
      : ((e.eventSystemFlags |= l),
        (n = e.targetContainers),
        u !== null && n.indexOf(u) === -1 && n.push(u),
        e);
  }
  function $2(e, n, a, l, u) {
    switch (n) {
      case "focusin":
        return ((Wn = Ns(Wn, e, n, a, l, u)), !0);
      case "dragenter":
        return (($n = Ns($n, e, n, a, l, u)), !0);
      case "mouseover":
        return ((Jn = Ns(Jn, e, n, a, l, u)), !0);
      case "pointerover":
        var f = u.pointerId;
        return (js.set(f, Ns(js.get(f) || null, e, n, a, l, u)), !0);
      case "gotpointercapture":
        return (
          (f = u.pointerId),
          Cs.set(f, Ns(Cs.get(f) || null, e, n, a, l, u)),
          !0
        );
    }
    return !1;
  }
  function u0(e) {
    var n = Bi(e.target);
    if (n !== null) {
      var a = c(n);
      if (a !== null) {
        if (((n = a.tag), n === 13)) {
          if (((n = d(a)), n !== null)) {
            ((e.blockedOn = n),
              Iy(e.priority, function () {
                if (a.tag === 13) {
                  var l = At();
                  l = uo(l);
                  var u = Qi(a, l);
                  (u !== null && jt(u, a, l), pu(a, l));
                }
              }));
            return;
          }
        } else if (n === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function yl(e) {
    if (e.blockedOn !== null) return !1;
    for (var n = e.targetContainers; 0 < n.length; ) {
      var a = vu(e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var l = new a.constructor(a.type, a);
        ((wo = l), a.target.dispatchEvent(l), (wo = null));
      } else return ((n = Vi(a)), n !== null && l0(n), (e.blockedOn = a), !1);
      n.shift();
    }
    return !0;
  }
  function d0(e, n, a) {
    yl(e) && a.delete(n);
  }
  function J2() {
    ((xu = !1),
      Wn !== null && yl(Wn) && (Wn = null),
      $n !== null && yl($n) && ($n = null),
      Jn !== null && yl(Jn) && (Jn = null),
      js.forEach(d0),
      Cs.forEach(d0));
  }
  function xl(e, n) {
    e.blockedOn === n &&
      ((e.blockedOn = null),
      xu ||
        ((xu = !0),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, J2)));
  }
  var bl = null;
  function f0(e) {
    bl !== e &&
      ((bl = e),
      t.unstable_scheduleCallback(t.unstable_NormalPriority, function () {
        bl === e && (bl = null);
        for (var n = 0; n < e.length; n += 3) {
          var a = e[n],
            l = e[n + 1],
            u = e[n + 2];
          if (typeof l != "function") {
            if (yu(l || a) === null) continue;
            break;
          }
          var f = Vi(a);
          f !== null &&
            (e.splice(n, 3),
            (n -= 3),
            yc(f, { pending: !0, data: u, method: a.method, action: l }, l, u));
        }
      }));
  }
  function Rs(e) {
    function n(j) {
      return xl(j, e);
    }
    (Wn !== null && xl(Wn, e),
      $n !== null && xl($n, e),
      Jn !== null && xl(Jn, e),
      js.forEach(n),
      Cs.forEach(n));
    for (var a = 0; a < ei.length; a++) {
      var l = ei[a];
      l.blockedOn === e && (l.blockedOn = null);
    }
    for (; 0 < ei.length && ((a = ei[0]), a.blockedOn === null); )
      (u0(a), a.blockedOn === null && ei.shift());
    if (((a = (e.ownerDocument || e).$$reactFormReplay), a != null))
      for (l = 0; l < a.length; l += 3) {
        var u = a[l],
          f = a[l + 1],
          x = u[ft] || null;
        if (typeof f == "function") x || f0(a);
        else if (x) {
          var w = null;
          if (f && f.hasAttribute("formAction")) {
            if (((u = f), (x = f[ft] || null))) w = x.formAction;
            else if (yu(u) !== null) continue;
          } else w = x.action;
          (typeof w == "function" ? (a[l + 1] = w) : (a.splice(l, 3), (l -= 3)),
            f0(a));
        }
      }
  }
  function bu(e) {
    this._internalRoot = e;
  }
  ((wl.prototype.render = bu.prototype.render =
    function (e) {
      var n = this._internalRoot;
      if (n === null) throw Error(r(409));
      var a = n.current,
        l = At();
      s0(a, l, e, n, null, null);
    }),
    (wl.prototype.unmount = bu.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var n = e.containerInfo;
          (s0(e.current, 2, null, e, null, null), nl(), (n[ki] = null));
        }
      }));
  function wl(e) {
    this._internalRoot = e;
  }
  wl.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var n = Nf();
      e = { blockedOn: null, target: e, priority: n };
      for (var a = 0; a < ei.length && n !== 0 && n < ei[a].priority; a++);
      (ei.splice(a, 0, e), a === 0 && u0(e));
    }
  };
  var h0 = i.version;
  if (h0 !== "19.1.0") throw Error(r(527, h0, "19.1.0"));
  K.findDOMNode = function (e) {
    var n = e._reactInternals;
    if (n === void 0)
      throw typeof e.render == "function"
        ? Error(r(188))
        : ((e = Object.keys(e).join(",")), Error(r(268, e)));
    return (
      (e = p(n)),
      (e = e !== null ? g(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var eb = {
    bundleType: 0,
    version: "19.1.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: L,
    reconcilerVersion: "19.1.0",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Sl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Sl.isDisabled && Sl.supportsFiber)
      try {
        ((za = Sl.inject(eb)), (xt = Sl));
      } catch {}
  }
  return (
    (Os.createRoot = function (e, n) {
      if (!o(e)) throw Error(r(299));
      var a = !1,
        l = "",
        u = Nm,
        f = Rm,
        x = Dm,
        w = null;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (a = !0),
          n.identifierPrefix !== void 0 && (l = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (u = n.onUncaughtError),
          n.onCaughtError !== void 0 && (f = n.onCaughtError),
          n.onRecoverableError !== void 0 && (x = n.onRecoverableError),
          n.unstable_transitionCallbacks !== void 0 &&
            (w = n.unstable_transitionCallbacks)),
        (n = i0(e, 1, !1, null, null, a, l, u, f, x, w, null)),
        (e[ki] = n.current),
        nu(e),
        new bu(n)
      );
    }),
    (Os.hydrateRoot = function (e, n, a) {
      if (!o(e)) throw Error(r(299));
      var l = !1,
        u = "",
        f = Nm,
        x = Rm,
        w = Dm,
        j = null,
        B = null;
      return (
        a != null &&
          (a.unstable_strictMode === !0 && (l = !0),
          a.identifierPrefix !== void 0 && (u = a.identifierPrefix),
          a.onUncaughtError !== void 0 && (f = a.onUncaughtError),
          a.onCaughtError !== void 0 && (x = a.onCaughtError),
          a.onRecoverableError !== void 0 && (w = a.onRecoverableError),
          a.unstable_transitionCallbacks !== void 0 &&
            (j = a.unstable_transitionCallbacks),
          a.formState !== void 0 && (B = a.formState)),
        (n = i0(e, 1, !0, n, a ?? null, l, u, f, x, w, j, B)),
        (n.context = a0(null)),
        (a = n.current),
        (l = At()),
        (l = uo(l)),
        (u = Bn(l)),
        (u.callback = null),
        Vn(a, u, l),
        (a = l),
        (n.current.lanes = a),
        ka(n, a),
        $t(n),
        (e[ki] = n.current),
        nu(e),
        new wl(n)
      );
    }),
    (Os.version = "19.1.0"),
    Os
  );
}
var T0;
function db() {
  if (T0) return Tu.exports;
  T0 = 1;
  function t() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (i) {
        console.error(i);
      }
  }
  return (t(), (Tu.exports = ub()), Tu.exports);
}
var fb = db(),
  Ps = {},
  M0;
function hb() {
  if (M0) return Ps;
  ((M0 = 1),
    Object.defineProperty(Ps, "__esModule", { value: !0 }),
    (Ps.parse = d),
    (Ps.serialize = g));
  const t = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/,
    i = /^[\u0021-\u003A\u003C-\u007E]*$/,
    s =
      /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i,
    r = /^[\u0020-\u003A\u003D-\u007E]*$/,
    o = Object.prototype.toString,
    c = (() => {
      const b = function () {};
      return ((b.prototype = Object.create(null)), b);
    })();
  function d(b, T) {
    const S = new c(),
      C = b.length;
    if (C < 2) return S;
    const O = T?.decode || v;
    let M = 0;
    do {
      const D = b.indexOf("=", M);
      if (D === -1) break;
      const R = b.indexOf(";", M),
        U = R === -1 ? C : R;
      if (D > U) {
        M = b.lastIndexOf(";", D - 1) + 1;
        continue;
      }
      const z = m(b, M, D),
        F = p(b, D, z),
        Z = b.slice(z, F);
      if (S[Z] === void 0) {
        let H = m(b, D + 1, U),
          I = p(b, U, H);
        const Q = O(b.slice(H, I));
        S[Z] = Q;
      }
      M = U + 1;
    } while (M < C);
    return S;
  }
  function m(b, T, S) {
    do {
      const C = b.charCodeAt(T);
      if (C !== 32 && C !== 9) return T;
    } while (++T < S);
    return S;
  }
  function p(b, T, S) {
    for (; T > S; ) {
      const C = b.charCodeAt(--T);
      if (C !== 32 && C !== 9) return T + 1;
    }
    return S;
  }
  function g(b, T, S) {
    const C = S?.encode || encodeURIComponent;
    if (!t.test(b)) throw new TypeError(`argument name is invalid: ${b}`);
    const O = C(T);
    if (!i.test(O)) throw new TypeError(`argument val is invalid: ${T}`);
    let M = b + "=" + O;
    if (!S) return M;
    if (S.maxAge !== void 0) {
      if (!Number.isInteger(S.maxAge))
        throw new TypeError(`option maxAge is invalid: ${S.maxAge}`);
      M += "; Max-Age=" + S.maxAge;
    }
    if (S.domain) {
      if (!s.test(S.domain))
        throw new TypeError(`option domain is invalid: ${S.domain}`);
      M += "; Domain=" + S.domain;
    }
    if (S.path) {
      if (!r.test(S.path))
        throw new TypeError(`option path is invalid: ${S.path}`);
      M += "; Path=" + S.path;
    }
    if (S.expires) {
      if (!y(S.expires) || !Number.isFinite(S.expires.valueOf()))
        throw new TypeError(`option expires is invalid: ${S.expires}`);
      M += "; Expires=" + S.expires.toUTCString();
    }
    if (
      (S.httpOnly && (M += "; HttpOnly"),
      S.secure && (M += "; Secure"),
      S.partitioned && (M += "; Partitioned"),
      S.priority)
    )
      switch (
        typeof S.priority == "string" ? S.priority.toLowerCase() : void 0
      ) {
        case "low":
          M += "; Priority=Low";
          break;
        case "medium":
          M += "; Priority=Medium";
          break;
        case "high":
          M += "; Priority=High";
          break;
        default:
          throw new TypeError(`option priority is invalid: ${S.priority}`);
      }
    if (S.sameSite)
      switch (
        typeof S.sameSite == "string" ? S.sameSite.toLowerCase() : S.sameSite
      ) {
        case !0:
        case "strict":
          M += "; SameSite=Strict";
          break;
        case "lax":
          M += "; SameSite=Lax";
          break;
        case "none":
          M += "; SameSite=None";
          break;
        default:
          throw new TypeError(`option sameSite is invalid: ${S.sameSite}`);
      }
    return M;
  }
  function v(b) {
    if (b.indexOf("%") === -1) return b;
    try {
      return decodeURIComponent(b);
    } catch {
      return b;
    }
  }
  function y(b) {
    return o.call(b) === "[object Date]";
  }
  return Ps;
}
hb();
var E0 = "popstate";
function mb(t = {}) {
  function i(r, o) {
    let { pathname: c, search: d, hash: m } = r.location;
    return Ju(
      "",
      { pathname: c, search: d, hash: m },
      (o.state && o.state.usr) || null,
      (o.state && o.state.key) || "default",
    );
  }
  function s(r, o) {
    return typeof o == "string" ? o : Fs(o);
  }
  return gb(i, s, null, t);
}
function Ve(t, i) {
  if (t === !1 || t === null || typeof t > "u") throw new Error(i);
}
function sn(t, i) {
  if (!t) {
    typeof console < "u" && console.warn(i);
    try {
      throw new Error(i);
    } catch {}
  }
}
function pb() {
  return Math.random().toString(36).substring(2, 10);
}
function A0(t, i) {
  return { usr: t.state, key: t.key, idx: i };
}
function Ju(t, i, s = null, r) {
  return {
    pathname: typeof t == "string" ? t : t.pathname,
    search: "",
    hash: "",
    ...(typeof i == "string" ? Na(i) : i),
    state: s,
    key: (i && i.key) || r || pb(),
  };
}
function Fs({ pathname: t = "/", search: i = "", hash: s = "" }) {
  return (
    i && i !== "?" && (t += i.charAt(0) === "?" ? i : "?" + i),
    s && s !== "#" && (t += s.charAt(0) === "#" ? s : "#" + s),
    t
  );
}
function Na(t) {
  let i = {};
  if (t) {
    let s = t.indexOf("#");
    s >= 0 && ((i.hash = t.substring(s)), (t = t.substring(0, s)));
    let r = t.indexOf("?");
    (r >= 0 && ((i.search = t.substring(r)), (t = t.substring(0, r))),
      t && (i.pathname = t));
  }
  return i;
}
function gb(t, i, s, r = {}) {
  let { window: o = document.defaultView, v5Compat: c = !1 } = r,
    d = o.history,
    m = "POP",
    p = null,
    g = v();
  g == null && ((g = 0), d.replaceState({ ...d.state, idx: g }, ""));
  function v() {
    return (d.state || { idx: null }).idx;
  }
  function y() {
    m = "POP";
    let O = v(),
      M = O == null ? null : O - g;
    ((g = O), p && p({ action: m, location: C.location, delta: M }));
  }
  function b(O, M) {
    m = "PUSH";
    let D = Ju(C.location, O, M);
    g = v() + 1;
    let R = A0(D, g),
      U = C.createHref(D);
    try {
      d.pushState(R, "", U);
    } catch (z) {
      if (z instanceof DOMException && z.name === "DataCloneError") throw z;
      o.location.assign(U);
    }
    c && p && p({ action: m, location: C.location, delta: 1 });
  }
  function T(O, M) {
    m = "REPLACE";
    let D = Ju(C.location, O, M);
    g = v();
    let R = A0(D, g),
      U = C.createHref(D);
    (d.replaceState(R, "", U),
      c && p && p({ action: m, location: C.location, delta: 0 }));
  }
  function S(O) {
    return vb(O);
  }
  let C = {
    get action() {
      return m;
    },
    get location() {
      return t(o, d);
    },
    listen(O) {
      if (p) throw new Error("A history only accepts one active listener");
      return (
        o.addEventListener(E0, y),
        (p = O),
        () => {
          (o.removeEventListener(E0, y), (p = null));
        }
      );
    },
    createHref(O) {
      return i(o, O);
    },
    createURL: S,
    encodeLocation(O) {
      let M = S(O);
      return { pathname: M.pathname, search: M.search, hash: M.hash };
    },
    push: b,
    replace: T,
    go(O) {
      return d.go(O);
    },
  };
  return C;
}
function vb(t, i = !1) {
  let s = "http://localhost";
  (typeof window < "u" &&
    (s =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    Ve(s, "No window.location.(origin|href) available to create URL"));
  let r = typeof t == "string" ? t : Fs(t);
  return (
    (r = r.replace(/ $/, "%20")),
    !i && r.startsWith("//") && (r = s + r),
    new URL(r, s)
  );
}
function dv(t, i, s = "/") {
  return yb(t, i, s, !1);
}
function yb(t, i, s, r) {
  let o = typeof i == "string" ? Na(i) : i,
    c = jn(o.pathname || "/", s);
  if (c == null) return null;
  let d = fv(t);
  xb(d);
  let m = null;
  for (let p = 0; m == null && p < d.length; ++p) {
    let g = Rb(c);
    m = Cb(d[p], g, r);
  }
  return m;
}
function fv(t, i = [], s = [], r = "") {
  let o = (c, d, m) => {
    let p = {
      relativePath: m === void 0 ? c.path || "" : m,
      caseSensitive: c.caseSensitive === !0,
      childrenIndex: d,
      route: c,
    };
    p.relativePath.startsWith("/") &&
      (Ve(
        p.relativePath.startsWith(r),
        `Absolute route path "${p.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
      (p.relativePath = p.relativePath.slice(r.length)));
    let g = An([r, p.relativePath]),
      v = s.concat(p);
    (c.children &&
      c.children.length > 0 &&
      (Ve(
        c.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${g}".`,
      ),
      fv(c.children, i, v, g)),
      !(c.path == null && !c.index) &&
        i.push({ path: g, score: Ab(g, c.index), routesMeta: v }));
  };
  return (
    t.forEach((c, d) => {
      if (c.path === "" || !c.path?.includes("?")) o(c, d);
      else for (let m of hv(c.path)) o(c, d, m);
    }),
    i
  );
}
function hv(t) {
  let i = t.split("/");
  if (i.length === 0) return [];
  let [s, ...r] = i,
    o = s.endsWith("?"),
    c = s.replace(/\?$/, "");
  if (r.length === 0) return o ? [c, ""] : [c];
  let d = hv(r.join("/")),
    m = [];
  return (
    m.push(...d.map((p) => (p === "" ? c : [c, p].join("/")))),
    o && m.push(...d),
    m.map((p) => (t.startsWith("/") && p === "" ? "/" : p))
  );
}
function xb(t) {
  t.sort((i, s) =>
    i.score !== s.score
      ? s.score - i.score
      : jb(
          i.routesMeta.map((r) => r.childrenIndex),
          s.routesMeta.map((r) => r.childrenIndex),
        ),
  );
}
var bb = /^:[\w-]+$/,
  wb = 3,
  Sb = 2,
  Tb = 1,
  Mb = 10,
  Eb = -2,
  j0 = (t) => t === "*";
function Ab(t, i) {
  let s = t.split("/"),
    r = s.length;
  return (
    s.some(j0) && (r += Eb),
    i && (r += Sb),
    s
      .filter((o) => !j0(o))
      .reduce((o, c) => o + (bb.test(c) ? wb : c === "" ? Tb : Mb), r)
  );
}
function jb(t, i) {
  return t.length === i.length && t.slice(0, -1).every((r, o) => r === i[o])
    ? t[t.length - 1] - i[i.length - 1]
    : 0;
}
function Cb(t, i, s = !1) {
  let { routesMeta: r } = t,
    o = {},
    c = "/",
    d = [];
  for (let m = 0; m < r.length; ++m) {
    let p = r[m],
      g = m === r.length - 1,
      v = c === "/" ? i : i.slice(c.length) || "/",
      y = Ul(
        { path: p.relativePath, caseSensitive: p.caseSensitive, end: g },
        v,
      ),
      b = p.route;
    if (
      (!y &&
        g &&
        s &&
        !r[r.length - 1].route.index &&
        (y = Ul(
          { path: p.relativePath, caseSensitive: p.caseSensitive, end: !1 },
          v,
        )),
      !y)
    )
      return null;
    (Object.assign(o, y.params),
      d.push({
        params: o,
        pathname: An([c, y.pathname]),
        pathnameBase: zb(An([c, y.pathnameBase])),
        route: b,
      }),
      y.pathnameBase !== "/" && (c = An([c, y.pathnameBase])));
  }
  return d;
}
function Ul(t, i) {
  typeof t == "string" && (t = { path: t, caseSensitive: !1, end: !0 });
  let [s, r] = Nb(t.path, t.caseSensitive, t.end),
    o = i.match(s);
  if (!o) return null;
  let c = o[0],
    d = c.replace(/(.)\/+$/, "$1"),
    m = o.slice(1);
  return {
    params: r.reduce((g, { paramName: v, isOptional: y }, b) => {
      if (v === "*") {
        let S = m[b] || "";
        d = c.slice(0, c.length - S.length).replace(/(.)\/+$/, "$1");
      }
      const T = m[b];
      return (
        y && !T ? (g[v] = void 0) : (g[v] = (T || "").replace(/%2F/g, "/")),
        g
      );
    }, {}),
    pathname: c,
    pathnameBase: d,
    pattern: t,
  };
}
function Nb(t, i = !1, s = !0) {
  sn(
    t === "*" || !t.endsWith("*") || t.endsWith("/*"),
    `Route path "${t}" will be treated as if it were "${t.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${t.replace(/\*$/, "/*")}".`,
  );
  let r = [],
    o =
      "^" +
      t
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (d, m, p) => (
            r.push({ paramName: m, isOptional: p != null }),
            p ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        );
  return (
    t.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (o += t === "*" || t === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : s
        ? (o += "\\/*$")
        : t !== "" && t !== "/" && (o += "(?:(?=\\/|$))"),
    [new RegExp(o, i ? void 0 : "i"), r]
  );
}
function Rb(t) {
  try {
    return t
      .split("/")
      .map((i) => decodeURIComponent(i).replace(/\//g, "%2F"))
      .join("/");
  } catch (i) {
    return (
      sn(
        !1,
        `The URL path "${t}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${i}).`,
      ),
      t
    );
  }
}
function jn(t, i) {
  if (i === "/") return t;
  if (!t.toLowerCase().startsWith(i.toLowerCase())) return null;
  let s = i.endsWith("/") ? i.length - 1 : i.length,
    r = t.charAt(s);
  return r && r !== "/" ? null : t.slice(s) || "/";
}
function Db(t, i = "/") {
  let {
    pathname: s,
    search: r = "",
    hash: o = "",
  } = typeof t == "string" ? Na(t) : t;
  return {
    pathname: s ? (s.startsWith("/") ? s : Ob(s, i)) : i,
    search: Lb(r),
    hash: kb(o),
  };
}
function Ob(t, i) {
  let s = i.replace(/\/+$/, "").split("/");
  return (
    t.split("/").forEach((o) => {
      o === ".." ? s.length > 1 && s.pop() : o !== "." && s.push(o);
    }),
    s.length > 1 ? s.join("/") : "/"
  );
}
function ju(t, i, s, r) {
  return `Cannot include a '${t}' character in a manually specified \`to.${i}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function Pb(t) {
  return t.filter(
    (i, s) => s === 0 || (i.route.path && i.route.path.length > 0),
  );
}
function mv(t) {
  let i = Pb(t);
  return i.map((s, r) => (r === i.length - 1 ? s.pathname : s.pathnameBase));
}
function pv(t, i, s, r = !1) {
  let o;
  typeof t == "string"
    ? (o = Na(t))
    : ((o = { ...t }),
      Ve(
        !o.pathname || !o.pathname.includes("?"),
        ju("?", "pathname", "search", o),
      ),
      Ve(
        !o.pathname || !o.pathname.includes("#"),
        ju("#", "pathname", "hash", o),
      ),
      Ve(!o.search || !o.search.includes("#"), ju("#", "search", "hash", o)));
  let c = t === "" || o.pathname === "",
    d = c ? "/" : o.pathname,
    m;
  if (d == null) m = s;
  else {
    let y = i.length - 1;
    if (!r && d.startsWith("..")) {
      let b = d.split("/");
      for (; b[0] === ".."; ) (b.shift(), (y -= 1));
      o.pathname = b.join("/");
    }
    m = y >= 0 ? i[y] : "/";
  }
  let p = Db(o, m),
    g = d && d !== "/" && d.endsWith("/"),
    v = (c || d === ".") && s.endsWith("/");
  return (!p.pathname.endsWith("/") && (g || v) && (p.pathname += "/"), p);
}
var An = (t) => t.join("/").replace(/\/\/+/g, "/"),
  zb = (t) => t.replace(/\/+$/, "").replace(/^\/*/, "/"),
  Lb = (t) => (!t || t === "?" ? "" : t.startsWith("?") ? t : "?" + t),
  kb = (t) => (!t || t === "#" ? "" : t.startsWith("#") ? t : "#" + t);
function Bb(t) {
  return (
    t != null &&
    typeof t.status == "number" &&
    typeof t.statusText == "string" &&
    typeof t.internal == "boolean" &&
    "data" in t
  );
}
var gv = ["POST", "PUT", "PATCH", "DELETE"];
new Set(gv);
var Vb = ["GET", ...gv];
new Set(Vb);
var Ra = A.createContext(null);
Ra.displayName = "DataRouter";
var Wl = A.createContext(null);
Wl.displayName = "DataRouterState";
var vv = A.createContext({ isTransitioning: !1 });
vv.displayName = "ViewTransition";
var _b = A.createContext(new Map());
_b.displayName = "Fetchers";
var Ub = A.createContext(null);
Ub.displayName = "Await";
var rn = A.createContext(null);
rn.displayName = "Navigation";
var tr = A.createContext(null);
tr.displayName = "Location";
var ln = A.createContext({ outlet: null, matches: [], isDataRoute: !1 });
ln.displayName = "Route";
var Rd = A.createContext(null);
Rd.displayName = "RouteError";
function Hb(t, { relative: i } = {}) {
  Ve(
    nr(),
    "useHref() may be used only in the context of a <Router> component.",
  );
  let { basename: s, navigator: r } = A.useContext(rn),
    { hash: o, pathname: c, search: d } = ir(t, { relative: i }),
    m = c;
  return (
    s !== "/" && (m = c === "/" ? s : An([s, c])),
    r.createHref({ pathname: m, search: d, hash: o })
  );
}
function nr() {
  return A.useContext(tr) != null;
}
function li() {
  return (
    Ve(
      nr(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    A.useContext(tr).location
  );
}
var yv =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function xv(t) {
  A.useContext(rn).static || A.useLayoutEffect(t);
}
function Gb() {
  let { isDataRoute: t } = A.useContext(ln);
  return t ? n4() : qb();
}
function qb() {
  Ve(
    nr(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let t = A.useContext(Ra),
    { basename: i, navigator: s } = A.useContext(rn),
    { matches: r } = A.useContext(ln),
    { pathname: o } = li(),
    c = JSON.stringify(mv(r)),
    d = A.useRef(!1);
  return (
    xv(() => {
      d.current = !0;
    }),
    A.useCallback(
      (p, g = {}) => {
        if ((sn(d.current, yv), !d.current)) return;
        if (typeof p == "number") {
          s.go(p);
          return;
        }
        let v = pv(p, JSON.parse(c), o, g.relative === "path");
        (t == null &&
          i !== "/" &&
          (v.pathname = v.pathname === "/" ? i : An([i, v.pathname])),
          (g.replace ? s.replace : s.push)(v, g.state, g));
      },
      [i, s, c, o, t],
    )
  );
}
A.createContext(null);
function Yb() {
  let { matches: t } = A.useContext(ln),
    i = t[t.length - 1];
  return i ? i.params : {};
}
function ir(t, { relative: i } = {}) {
  let { matches: s } = A.useContext(ln),
    { pathname: r } = li(),
    o = JSON.stringify(mv(s));
  return A.useMemo(() => pv(t, JSON.parse(o), r, i === "path"), [t, o, r, i]);
}
function Ib(t, i) {
  return bv(t, i);
}
function bv(t, i, s, r) {
  Ve(
    nr(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: o } = A.useContext(rn),
    { matches: c } = A.useContext(ln),
    d = c[c.length - 1],
    m = d ? d.params : {},
    p = d ? d.pathname : "/",
    g = d ? d.pathnameBase : "/",
    v = d && d.route;
  {
    let M = (v && v.path) || "";
    wv(
      p,
      !v || M.endsWith("*") || M.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M === "/" ? "*" : `${M}/*`}">.`,
    );
  }
  let y = li(),
    b;
  if (i) {
    let M = typeof i == "string" ? Na(i) : i;
    (Ve(
      g === "/" || M.pathname?.startsWith(g),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${g}" but pathname "${M.pathname}" was given in the \`location\` prop.`,
    ),
      (b = M));
  } else b = y;
  let T = b.pathname || "/",
    S = T;
  if (g !== "/") {
    let M = g.replace(/^\//, "").split("/");
    S = "/" + T.replace(/^\//, "").split("/").slice(M.length).join("/");
  }
  let C = dv(t, { pathname: S });
  (sn(
    v || C != null,
    `No routes matched location "${b.pathname}${b.search}${b.hash}" `,
  ),
    sn(
      C == null ||
        C[C.length - 1].route.element !== void 0 ||
        C[C.length - 1].route.Component !== void 0 ||
        C[C.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${b.pathname}${b.search}${b.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let O = Qb(
    C &&
      C.map((M) =>
        Object.assign({}, M, {
          params: Object.assign({}, m, M.params),
          pathname: An([
            g,
            o.encodeLocation
              ? o.encodeLocation(M.pathname).pathname
              : M.pathname,
          ]),
          pathnameBase:
            M.pathnameBase === "/"
              ? g
              : An([
                  g,
                  o.encodeLocation
                    ? o.encodeLocation(M.pathnameBase).pathname
                    : M.pathnameBase,
                ]),
        }),
      ),
    c,
    s,
    r,
  );
  return i && O
    ? A.createElement(
        tr.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              ...b,
            },
            navigationType: "POP",
          },
        },
        O,
      )
    : O;
}
function Xb() {
  let t = t4(),
    i = Bb(t)
      ? `${t.status} ${t.statusText}`
      : t instanceof Error
        ? t.message
        : JSON.stringify(t),
    s = t instanceof Error ? t.stack : null,
    r = "rgba(200,200,200, 0.5)",
    o = { padding: "0.5rem", backgroundColor: r },
    c = { padding: "2px 4px", backgroundColor: r },
    d = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", t),
    (d = A.createElement(
      A.Fragment,
      null,
      A.createElement("p", null, "💿 Hey developer 👋"),
      A.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        A.createElement("code", { style: c }, "ErrorBoundary"),
        " or",
        " ",
        A.createElement("code", { style: c }, "errorElement"),
        " prop on your route.",
      ),
    )),
    A.createElement(
      A.Fragment,
      null,
      A.createElement("h2", null, "Unexpected Application Error!"),
      A.createElement("h3", { style: { fontStyle: "italic" } }, i),
      s ? A.createElement("pre", { style: o }, s) : null,
      d,
    )
  );
}
var Fb = A.createElement(Xb, null),
  Kb = class extends A.Component {
    constructor(t) {
      (super(t),
        (this.state = {
          location: t.location,
          revalidation: t.revalidation,
          error: t.error,
        }));
    }
    static getDerivedStateFromError(t) {
      return { error: t };
    }
    static getDerivedStateFromProps(t, i) {
      return i.location !== t.location ||
        (i.revalidation !== "idle" && t.revalidation === "idle")
        ? { error: t.error, location: t.location, revalidation: t.revalidation }
        : {
            error: t.error !== void 0 ? t.error : i.error,
            location: i.location,
            revalidation: t.revalidation || i.revalidation,
          };
    }
    componentDidCatch(t, i) {
      console.error(
        "React Router caught the following error during render",
        t,
        i,
      );
    }
    render() {
      return this.state.error !== void 0
        ? A.createElement(
            ln.Provider,
            { value: this.props.routeContext },
            A.createElement(Rd.Provider, {
              value: this.state.error,
              children: this.props.component,
            }),
          )
        : this.props.children;
    }
  };
function Zb({ routeContext: t, match: i, children: s }) {
  let r = A.useContext(Ra);
  return (
    r &&
      r.static &&
      r.staticContext &&
      (i.route.errorElement || i.route.ErrorBoundary) &&
      (r.staticContext._deepestRenderedBoundaryId = i.route.id),
    A.createElement(ln.Provider, { value: t }, s)
  );
}
function Qb(t, i = [], s = null, r = null) {
  if (t == null) {
    if (!s) return null;
    if (s.errors) t = s.matches;
    else if (i.length === 0 && !s.initialized && s.matches.length > 0)
      t = s.matches;
    else return null;
  }
  let o = t,
    c = s?.errors;
  if (c != null) {
    let p = o.findIndex((g) => g.route.id && c?.[g.route.id] !== void 0);
    (Ve(
      p >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(c).join(",")}`,
    ),
      (o = o.slice(0, Math.min(o.length, p + 1))));
  }
  let d = !1,
    m = -1;
  if (s)
    for (let p = 0; p < o.length; p++) {
      let g = o[p];
      if (
        ((g.route.HydrateFallback || g.route.hydrateFallbackElement) && (m = p),
        g.route.id)
      ) {
        let { loaderData: v, errors: y } = s,
          b =
            g.route.loader &&
            !v.hasOwnProperty(g.route.id) &&
            (!y || y[g.route.id] === void 0);
        if (g.route.lazy || b) {
          ((d = !0), m >= 0 ? (o = o.slice(0, m + 1)) : (o = [o[0]]));
          break;
        }
      }
    }
  return o.reduceRight((p, g, v) => {
    let y,
      b = !1,
      T = null,
      S = null;
    s &&
      ((y = c && g.route.id ? c[g.route.id] : void 0),
      (T = g.route.errorElement || Fb),
      d &&
        (m < 0 && v === 0
          ? (wv(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (b = !0),
            (S = null))
          : m === v &&
            ((b = !0), (S = g.route.hydrateFallbackElement || null))));
    let C = i.concat(o.slice(0, v + 1)),
      O = () => {
        let M;
        return (
          y
            ? (M = T)
            : b
              ? (M = S)
              : g.route.Component
                ? (M = A.createElement(g.route.Component, null))
                : g.route.element
                  ? (M = g.route.element)
                  : (M = p),
          A.createElement(Zb, {
            match: g,
            routeContext: { outlet: p, matches: C, isDataRoute: s != null },
            children: M,
          })
        );
      };
    return s && (g.route.ErrorBoundary || g.route.errorElement || v === 0)
      ? A.createElement(Kb, {
          location: s.location,
          revalidation: s.revalidation,
          component: T,
          error: y,
          children: O(),
          routeContext: { outlet: null, matches: C, isDataRoute: !0 },
        })
      : O();
  }, null);
}
function Dd(t) {
  return `${t} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Wb(t) {
  let i = A.useContext(Ra);
  return (Ve(i, Dd(t)), i);
}
function $b(t) {
  let i = A.useContext(Wl);
  return (Ve(i, Dd(t)), i);
}
function Jb(t) {
  let i = A.useContext(ln);
  return (Ve(i, Dd(t)), i);
}
function Od(t) {
  let i = Jb(t),
    s = i.matches[i.matches.length - 1];
  return (
    Ve(
      s.route.id,
      `${t} can only be used on routes that contain a unique "id"`,
    ),
    s.route.id
  );
}
function e4() {
  return Od("useRouteId");
}
function t4() {
  let t = A.useContext(Rd),
    i = $b("useRouteError"),
    s = Od("useRouteError");
  return t !== void 0 ? t : i.errors?.[s];
}
function n4() {
  let { router: t } = Wb("useNavigate"),
    i = Od("useNavigate"),
    s = A.useRef(!1);
  return (
    xv(() => {
      s.current = !0;
    }),
    A.useCallback(
      async (o, c = {}) => {
        (sn(s.current, yv),
          s.current &&
            (typeof o == "number"
              ? t.navigate(o)
              : await t.navigate(o, { fromRouteId: i, ...c })));
      },
      [t, i],
    )
  );
}
var C0 = {};
function wv(t, i, s) {
  !i && !C0[t] && ((C0[t] = !0), sn(!1, s));
}
A.memo(i4);
function i4({ routes: t, future: i, state: s }) {
  return bv(t, void 0, s, i);
}
function _t(t) {
  Ve(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
  );
}
function a4({
  basename: t = "/",
  children: i = null,
  location: s,
  navigationType: r = "POP",
  navigator: o,
  static: c = !1,
}) {
  Ve(
    !nr(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let d = t.replace(/^\/*/, "/"),
    m = A.useMemo(
      () => ({ basename: d, navigator: o, static: c, future: {} }),
      [d, o, c],
    );
  typeof s == "string" && (s = Na(s));
  let {
      pathname: p = "/",
      search: g = "",
      hash: v = "",
      state: y = null,
      key: b = "default",
    } = s,
    T = A.useMemo(() => {
      let S = jn(p, d);
      return S == null
        ? null
        : {
            location: { pathname: S, search: g, hash: v, state: y, key: b },
            navigationType: r,
          };
    }, [d, p, g, v, y, b, r]);
  return (
    sn(
      T != null,
      `<Router basename="${d}"> is not able to match the URL "${p}${g}${v}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    T == null
      ? null
      : A.createElement(
          rn.Provider,
          { value: m },
          A.createElement(tr.Provider, { children: i, value: T }),
        )
  );
}
function s4({ children: t, location: i }) {
  return Ib(ed(t), i);
}
function ed(t, i = []) {
  let s = [];
  return (
    A.Children.forEach(t, (r, o) => {
      if (!A.isValidElement(r)) return;
      let c = [...i, o];
      if (r.type === A.Fragment) {
        s.push.apply(s, ed(r.props.children, c));
        return;
      }
      (Ve(
        r.type === _t,
        `[${typeof r.type == "string" ? r.type : r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      ),
        Ve(
          !r.props.index || !r.props.children,
          "An index route cannot have child routes.",
        ));
      let d = {
        id: r.props.id || c.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        hydrateFallbackElement: r.props.hydrateFallbackElement,
        HydrateFallback: r.props.HydrateFallback,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.hasErrorBoundary === !0 ||
          r.props.ErrorBoundary != null ||
          r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      (r.props.children && (d.children = ed(r.props.children, c)), s.push(d));
    }),
    s
  );
}
var Pl = "get",
  zl = "application/x-www-form-urlencoded";
function $l(t) {
  return t != null && typeof t.tagName == "string";
}
function r4(t) {
  return $l(t) && t.tagName.toLowerCase() === "button";
}
function l4(t) {
  return $l(t) && t.tagName.toLowerCase() === "form";
}
function o4(t) {
  return $l(t) && t.tagName.toLowerCase() === "input";
}
function c4(t) {
  return !!(t.metaKey || t.altKey || t.ctrlKey || t.shiftKey);
}
function u4(t, i) {
  return t.button === 0 && (!i || i === "_self") && !c4(t);
}
var Tl = null;
function d4() {
  if (Tl === null)
    try {
      (new FormData(document.createElement("form"), 0), (Tl = !1));
    } catch {
      Tl = !0;
    }
  return Tl;
}
var f4 = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function Cu(t) {
  return t != null && !f4.has(t)
    ? (sn(
        !1,
        `"${t}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${zl}"`,
      ),
      null)
    : t;
}
function h4(t, i) {
  let s, r, o, c, d;
  if (l4(t)) {
    let m = t.getAttribute("action");
    ((r = m ? jn(m, i) : null),
      (s = t.getAttribute("method") || Pl),
      (o = Cu(t.getAttribute("enctype")) || zl),
      (c = new FormData(t)));
  } else if (r4(t) || (o4(t) && (t.type === "submit" || t.type === "image"))) {
    let m = t.form;
    if (m == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let p = t.getAttribute("formaction") || m.getAttribute("action");
    if (
      ((r = p ? jn(p, i) : null),
      (s = t.getAttribute("formmethod") || m.getAttribute("method") || Pl),
      (o =
        Cu(t.getAttribute("formenctype")) ||
        Cu(m.getAttribute("enctype")) ||
        zl),
      (c = new FormData(m, t)),
      !d4())
    ) {
      let { name: g, type: v, value: y } = t;
      if (v === "image") {
        let b = g ? `${g}.` : "";
        (c.append(`${b}x`, "0"), c.append(`${b}y`, "0"));
      } else g && c.append(g, y);
    }
  } else {
    if ($l(t))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((s = Pl), (r = null), (o = zl), (d = t));
  }
  return (
    c && o === "text/plain" && ((d = c), (c = void 0)),
    { action: r, method: s.toLowerCase(), encType: o, formData: c, body: d }
  );
}
function Pd(t, i) {
  if (t === !1 || t === null || typeof t > "u") throw new Error(i);
}
async function m4(t, i) {
  if (t.id in i) return i[t.id];
  try {
    let s = await import(t.module);
    return ((i[t.id] = s), s);
  } catch (s) {
    return (
      console.error(
        `Error loading route module \`${t.module}\`, reloading page...`,
      ),
      console.error(s),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function p4(t) {
  return t == null
    ? !1
    : t.href == null
      ? t.rel === "preload" &&
        typeof t.imageSrcSet == "string" &&
        typeof t.imageSizes == "string"
      : typeof t.rel == "string" && typeof t.href == "string";
}
async function g4(t, i, s) {
  let r = await Promise.all(
    t.map(async (o) => {
      let c = i.routes[o.route.id];
      if (c) {
        let d = await m4(c, s);
        return d.links ? d.links() : [];
      }
      return [];
    }),
  );
  return b4(
    r
      .flat(1)
      .filter(p4)
      .filter((o) => o.rel === "stylesheet" || o.rel === "preload")
      .map((o) =>
        o.rel === "stylesheet"
          ? { ...o, rel: "prefetch", as: "style" }
          : { ...o, rel: "prefetch" },
      ),
  );
}
function N0(t, i, s, r, o, c) {
  let d = (p, g) => (s[g] ? p.route.id !== s[g].route.id : !0),
    m = (p, g) =>
      s[g].pathname !== p.pathname ||
      (s[g].route.path?.endsWith("*") && s[g].params["*"] !== p.params["*"]);
  return c === "assets"
    ? i.filter((p, g) => d(p, g) || m(p, g))
    : c === "data"
      ? i.filter((p, g) => {
          let v = r.routes[p.route.id];
          if (!v || !v.hasLoader) return !1;
          if (d(p, g) || m(p, g)) return !0;
          if (p.route.shouldRevalidate) {
            let y = p.route.shouldRevalidate({
              currentUrl: new URL(
                o.pathname + o.search + o.hash,
                window.origin,
              ),
              currentParams: s[0]?.params || {},
              nextUrl: new URL(t, window.origin),
              nextParams: p.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof y == "boolean") return y;
          }
          return !0;
        })
      : [];
}
function v4(t, i, { includeHydrateFallback: s } = {}) {
  return y4(
    t
      .map((r) => {
        let o = i.routes[r.route.id];
        if (!o) return [];
        let c = [o.module];
        return (
          o.clientActionModule && (c = c.concat(o.clientActionModule)),
          o.clientLoaderModule && (c = c.concat(o.clientLoaderModule)),
          s &&
            o.hydrateFallbackModule &&
            (c = c.concat(o.hydrateFallbackModule)),
          o.imports && (c = c.concat(o.imports)),
          c
        );
      })
      .flat(1),
  );
}
function y4(t) {
  return [...new Set(t)];
}
function x4(t) {
  let i = {},
    s = Object.keys(t).sort();
  for (let r of s) i[r] = t[r];
  return i;
}
function b4(t, i) {
  let s = new Set();
  return (
    new Set(i),
    t.reduce((r, o) => {
      let c = JSON.stringify(x4(o));
      return (s.has(c) || (s.add(c), r.push({ key: c, link: o })), r);
    }, [])
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var w4 = new Set([100, 101, 204, 205]);
function S4(t, i) {
  let s =
    typeof t == "string"
      ? new URL(
          t,
          typeof window > "u"
            ? "server://singlefetch/"
            : window.location.origin,
        )
      : t;
  return (
    s.pathname === "/"
      ? (s.pathname = "_root.data")
      : i && jn(s.pathname, i) === "/"
        ? (s.pathname = `${i.replace(/\/$/, "")}/_root.data`)
        : (s.pathname = `${s.pathname.replace(/\/$/, "")}.data`),
    s
  );
}
function Sv() {
  let t = A.useContext(Ra);
  return (
    Pd(
      t,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    t
  );
}
function T4() {
  let t = A.useContext(Wl);
  return (
    Pd(
      t,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    t
  );
}
var zd = A.createContext(void 0);
zd.displayName = "FrameworkContext";
function Tv() {
  let t = A.useContext(zd);
  return (
    Pd(t, "You must render this element inside a <HydratedRouter> element"),
    t
  );
}
function M4(t, i) {
  let s = A.useContext(zd),
    [r, o] = A.useState(!1),
    [c, d] = A.useState(!1),
    {
      onFocus: m,
      onBlur: p,
      onMouseEnter: g,
      onMouseLeave: v,
      onTouchStart: y,
    } = i,
    b = A.useRef(null);
  (A.useEffect(() => {
    if ((t === "render" && d(!0), t === "viewport")) {
      let C = (M) => {
          M.forEach((D) => {
            d(D.isIntersecting);
          });
        },
        O = new IntersectionObserver(C, { threshold: 0.5 });
      return (
        b.current && O.observe(b.current),
        () => {
          O.disconnect();
        }
      );
    }
  }, [t]),
    A.useEffect(() => {
      if (r) {
        let C = setTimeout(() => {
          d(!0);
        }, 100);
        return () => {
          clearTimeout(C);
        };
      }
    }, [r]));
  let T = () => {
      o(!0);
    },
    S = () => {
      (o(!1), d(!1));
    };
  return s
    ? t !== "intent"
      ? [c, b, {}]
      : [
          c,
          b,
          {
            onFocus: zs(m, T),
            onBlur: zs(p, S),
            onMouseEnter: zs(g, T),
            onMouseLeave: zs(v, S),
            onTouchStart: zs(y, T),
          },
        ]
    : [!1, b, {}];
}
function zs(t, i) {
  return (s) => {
    (t && t(s), s.defaultPrevented || i(s));
  };
}
function E4({ page: t, ...i }) {
  let { router: s } = Sv(),
    r = A.useMemo(() => dv(s.routes, t, s.basename), [s.routes, t, s.basename]);
  return r ? A.createElement(j4, { page: t, matches: r, ...i }) : null;
}
function A4(t) {
  let { manifest: i, routeModules: s } = Tv(),
    [r, o] = A.useState([]);
  return (
    A.useEffect(() => {
      let c = !1;
      return (
        g4(t, i, s).then((d) => {
          c || o(d);
        }),
        () => {
          c = !0;
        }
      );
    }, [t, i, s]),
    r
  );
}
function j4({ page: t, matches: i, ...s }) {
  let r = li(),
    { manifest: o, routeModules: c } = Tv(),
    { basename: d } = Sv(),
    { loaderData: m, matches: p } = T4(),
    g = A.useMemo(() => N0(t, i, p, o, r, "data"), [t, i, p, o, r]),
    v = A.useMemo(() => N0(t, i, p, o, r, "assets"), [t, i, p, o, r]),
    y = A.useMemo(() => {
      if (t === r.pathname + r.search + r.hash) return [];
      let S = new Set(),
        C = !1;
      if (
        (i.forEach((M) => {
          let D = o.routes[M.route.id];
          !D ||
            !D.hasLoader ||
            ((!g.some((R) => R.route.id === M.route.id) &&
              M.route.id in m &&
              c[M.route.id]?.shouldRevalidate) ||
            D.hasClientLoader
              ? (C = !0)
              : S.add(M.route.id));
        }),
        S.size === 0)
      )
        return [];
      let O = S4(t, d);
      return (
        C &&
          S.size > 0 &&
          O.searchParams.set(
            "_routes",
            i
              .filter((M) => S.has(M.route.id))
              .map((M) => M.route.id)
              .join(","),
          ),
        [O.pathname + O.search]
      );
    }, [d, m, r, o, g, i, t, c]),
    b = A.useMemo(() => v4(v, o), [v, o]),
    T = A4(v);
  return A.createElement(
    A.Fragment,
    null,
    y.map((S) =>
      A.createElement("link", {
        key: S,
        rel: "prefetch",
        as: "fetch",
        href: S,
        ...s,
      }),
    ),
    b.map((S) =>
      A.createElement("link", { key: S, rel: "modulepreload", href: S, ...s }),
    ),
    T.map(({ key: S, link: C }) => A.createElement("link", { key: S, ...C })),
  );
}
function C4(...t) {
  return (i) => {
    t.forEach((s) => {
      typeof s == "function" ? s(i) : s != null && (s.current = i);
    });
  };
}
var Mv =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  Mv && (window.__reactRouterVersion = "7.6.3");
} catch {}
function N4({ basename: t, children: i, window: s }) {
  let r = A.useRef();
  r.current == null && (r.current = mb({ window: s, v5Compat: !0 }));
  let o = r.current,
    [c, d] = A.useState({ action: o.action, location: o.location }),
    m = A.useCallback(
      (p) => {
        A.startTransition(() => d(p));
      },
      [d],
    );
  return (
    A.useLayoutEffect(() => o.listen(m), [o, m]),
    A.createElement(a4, {
      basename: t,
      children: i,
      location: c.location,
      navigationType: c.action,
      navigator: o,
    })
  );
}
var Ev = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Ie = A.forwardRef(function (
    {
      onClick: i,
      discover: s = "render",
      prefetch: r = "none",
      relative: o,
      reloadDocument: c,
      replace: d,
      state: m,
      target: p,
      to: g,
      preventScrollReset: v,
      viewTransition: y,
      ...b
    },
    T,
  ) {
    let { basename: S } = A.useContext(rn),
      C = typeof g == "string" && Ev.test(g),
      O,
      M = !1;
    if (typeof g == "string" && C && ((O = g), Mv))
      try {
        let I = new URL(window.location.href),
          Q = g.startsWith("//") ? new URL(I.protocol + g) : new URL(g),
          $ = jn(Q.pathname, S);
        Q.origin === I.origin && $ != null
          ? (g = $ + Q.search + Q.hash)
          : (M = !0);
      } catch {
        sn(
          !1,
          `<Link to="${g}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
        );
      }
    let D = Hb(g, { relative: o }),
      [R, U, z] = M4(r, b),
      F = P4(g, {
        replace: d,
        state: m,
        target: p,
        preventScrollReset: v,
        relative: o,
        viewTransition: y,
      });
    function Z(I) {
      (i && i(I), I.defaultPrevented || F(I));
    }
    let H = A.createElement("a", {
      ...b,
      ...z,
      href: O || D,
      onClick: M || c ? i : Z,
      ref: C4(T, U),
      target: p,
      "data-discover": !C && s === "render" ? "true" : void 0,
    });
    return R && !C
      ? A.createElement(A.Fragment, null, H, A.createElement(E4, { page: D }))
      : H;
  });
Ie.displayName = "Link";
var R4 = A.forwardRef(function (
  {
    "aria-current": i = "page",
    caseSensitive: s = !1,
    className: r = "",
    end: o = !1,
    style: c,
    to: d,
    viewTransition: m,
    children: p,
    ...g
  },
  v,
) {
  let y = ir(d, { relative: g.relative }),
    b = li(),
    T = A.useContext(Wl),
    { navigator: S, basename: C } = A.useContext(rn),
    O = T != null && V4(y) && m === !0,
    M = S.encodeLocation ? S.encodeLocation(y).pathname : y.pathname,
    D = b.pathname,
    R =
      T && T.navigation && T.navigation.location
        ? T.navigation.location.pathname
        : null;
  (s ||
    ((D = D.toLowerCase()),
    (R = R ? R.toLowerCase() : null),
    (M = M.toLowerCase())),
    R && C && (R = jn(R, C) || R));
  const U = M !== "/" && M.endsWith("/") ? M.length - 1 : M.length;
  let z = D === M || (!o && D.startsWith(M) && D.charAt(U) === "/"),
    F =
      R != null &&
      (R === M || (!o && R.startsWith(M) && R.charAt(M.length) === "/")),
    Z = { isActive: z, isPending: F, isTransitioning: O },
    H = z ? i : void 0,
    I;
  typeof r == "function"
    ? (I = r(Z))
    : (I = [
        r,
        z ? "active" : null,
        F ? "pending" : null,
        O ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let Q = typeof c == "function" ? c(Z) : c;
  return A.createElement(
    Ie,
    {
      ...g,
      "aria-current": H,
      className: I,
      ref: v,
      style: Q,
      to: d,
      viewTransition: m,
    },
    typeof p == "function" ? p(Z) : p,
  );
});
R4.displayName = "NavLink";
var D4 = A.forwardRef(
  (
    {
      discover: t = "render",
      fetcherKey: i,
      navigate: s,
      reloadDocument: r,
      replace: o,
      state: c,
      method: d = Pl,
      action: m,
      onSubmit: p,
      relative: g,
      preventScrollReset: v,
      viewTransition: y,
      ...b
    },
    T,
  ) => {
    let S = k4(),
      C = B4(m, { relative: g }),
      O = d.toLowerCase() === "get" ? "get" : "post",
      M = typeof m == "string" && Ev.test(m),
      D = (R) => {
        if ((p && p(R), R.defaultPrevented)) return;
        R.preventDefault();
        let U = R.nativeEvent.submitter,
          z = U?.getAttribute("formmethod") || d;
        S(U || R.currentTarget, {
          fetcherKey: i,
          method: z,
          navigate: s,
          replace: o,
          state: c,
          relative: g,
          preventScrollReset: v,
          viewTransition: y,
        });
      };
    return A.createElement("form", {
      ref: T,
      method: O,
      action: C,
      onSubmit: r ? p : D,
      ...b,
      "data-discover": !M && t === "render" ? "true" : void 0,
    });
  },
);
D4.displayName = "Form";
function O4(t) {
  return `${t} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Av(t) {
  let i = A.useContext(Ra);
  return (Ve(i, O4(t)), i);
}
function P4(
  t,
  {
    target: i,
    replace: s,
    state: r,
    preventScrollReset: o,
    relative: c,
    viewTransition: d,
  } = {},
) {
  let m = Gb(),
    p = li(),
    g = ir(t, { relative: c });
  return A.useCallback(
    (v) => {
      if (u4(v, i)) {
        v.preventDefault();
        let y = s !== void 0 ? s : Fs(p) === Fs(g);
        m(t, {
          replace: y,
          state: r,
          preventScrollReset: o,
          relative: c,
          viewTransition: d,
        });
      }
    },
    [p, m, g, s, r, i, t, o, c, d],
  );
}
var z4 = 0,
  L4 = () => `__${String(++z4)}__`;
function k4() {
  let { router: t } = Av("useSubmit"),
    { basename: i } = A.useContext(rn),
    s = e4();
  return A.useCallback(
    async (r, o = {}) => {
      let { action: c, method: d, encType: m, formData: p, body: g } = h4(r, i);
      if (o.navigate === !1) {
        let v = o.fetcherKey || L4();
        await t.fetch(v, s, o.action || c, {
          preventScrollReset: o.preventScrollReset,
          formData: p,
          body: g,
          formMethod: o.method || d,
          formEncType: o.encType || m,
          flushSync: o.flushSync,
        });
      } else
        await t.navigate(o.action || c, {
          preventScrollReset: o.preventScrollReset,
          formData: p,
          body: g,
          formMethod: o.method || d,
          formEncType: o.encType || m,
          replace: o.replace,
          state: o.state,
          fromRouteId: s,
          flushSync: o.flushSync,
          viewTransition: o.viewTransition,
        });
    },
    [t, i, s],
  );
}
function B4(t, { relative: i } = {}) {
  let { basename: s } = A.useContext(rn),
    r = A.useContext(ln);
  Ve(r, "useFormAction must be used inside a RouteContext");
  let [o] = r.matches.slice(-1),
    c = { ...ir(t || ".", { relative: i }) },
    d = li();
  if (t == null) {
    c.search = d.search;
    let m = new URLSearchParams(c.search),
      p = m.getAll("index");
    if (p.some((v) => v === "")) {
      (m.delete("index"),
        p.filter((y) => y).forEach((y) => m.append("index", y)));
      let v = m.toString();
      c.search = v ? `?${v}` : "";
    }
  }
  return (
    (!t || t === ".") &&
      o.route.index &&
      (c.search = c.search ? c.search.replace(/^\?/, "?index&") : "?index"),
    s !== "/" && (c.pathname = c.pathname === "/" ? s : An([s, c.pathname])),
    Fs(c)
  );
}
function V4(t, i = {}) {
  let s = A.useContext(vv);
  Ve(
    s != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: r } = Av("useViewTransitionState"),
    o = ir(t, { relative: i.relative });
  if (!s.isTransitioning) return !1;
  let c = jn(s.currentLocation.pathname, r) || s.currentLocation.pathname,
    d = jn(s.nextLocation.pathname, r) || s.nextLocation.pathname;
  return Ul(o.pathname, d) != null || Ul(o.pathname, c) != null;
}
[...w4];
const Ld = A.createContext({});
function Jl(t) {
  const i = A.useRef(null);
  return (i.current === null && (i.current = t()), i.current);
}
const kd = typeof window < "u",
  Bd = kd ? A.useLayoutEffect : A.useEffect,
  eo = A.createContext(null);
function Vd(t, i) {
  t.indexOf(i) === -1 && t.push(i);
}
function _d(t, i) {
  const s = t.indexOf(i);
  s > -1 && t.splice(s, 1);
}
const Cn = (t, i, s) => (s > i ? i : s < t ? t : s);
let Ud = () => {};
const Nn = {},
  jv = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t);
function Cv(t) {
  return typeof t == "object" && t !== null;
}
const Nv = (t) => /^0[^.\s]+$/u.test(t);
function Hd(t) {
  let i;
  return () => (i === void 0 && (i = t()), i);
}
const Ht = (t) => t,
  _4 = (t, i) => (s) => i(t(s)),
  ar = (...t) => t.reduce(_4),
  Ks = (t, i, s) => {
    const r = i - t;
    return r === 0 ? 1 : (s - t) / r;
  };
class Gd {
  constructor() {
    this.subscriptions = [];
  }
  add(i) {
    return (Vd(this.subscriptions, i), () => _d(this.subscriptions, i));
  }
  notify(i, s, r) {
    const o = this.subscriptions.length;
    if (o)
      if (o === 1) this.subscriptions[0](i, s, r);
      else
        for (let c = 0; c < o; c++) {
          const d = this.subscriptions[c];
          d && d(i, s, r);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const en = (t) => t * 1e3,
  tn = (t) => t / 1e3;
function Rv(t, i) {
  return i ? t * (1e3 / i) : 0;
}
const Dv = (t, i, s) =>
    (((1 - 3 * s + 3 * i) * t + (3 * s - 6 * i)) * t + 3 * i) * t,
  U4 = 1e-7,
  H4 = 12;
function G4(t, i, s, r, o) {
  let c,
    d,
    m = 0;
  do ((d = i + (s - i) / 2), (c = Dv(d, r, o) - t), c > 0 ? (s = d) : (i = d));
  while (Math.abs(c) > U4 && ++m < H4);
  return d;
}
function sr(t, i, s, r) {
  if (t === i && s === r) return Ht;
  const o = (c) => G4(c, 0, 1, t, s);
  return (c) => (c === 0 || c === 1 ? c : Dv(o(c), i, r));
}
const Ov = (t) => (i) => (i <= 0.5 ? t(2 * i) / 2 : (2 - t(2 * (1 - i))) / 2),
  Pv = (t) => (i) => 1 - t(1 - i),
  zv = sr(0.33, 1.53, 0.69, 0.99),
  qd = Pv(zv),
  Lv = Ov(qd),
  kv = (t) =>
    (t *= 2) < 1 ? 0.5 * qd(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))),
  Yd = (t) => 1 - Math.sin(Math.acos(t)),
  Bv = Pv(Yd),
  Vv = Ov(Yd),
  q4 = sr(0.42, 0, 1, 1),
  Y4 = sr(0, 0, 0.58, 1),
  _v = sr(0.42, 0, 0.58, 1),
  I4 = (t) => Array.isArray(t) && typeof t[0] != "number",
  Uv = (t) => Array.isArray(t) && typeof t[0] == "number",
  X4 = {
    linear: Ht,
    easeIn: q4,
    easeInOut: _v,
    easeOut: Y4,
    circIn: Yd,
    circInOut: Vv,
    circOut: Bv,
    backIn: qd,
    backInOut: Lv,
    backOut: zv,
    anticipate: kv,
  },
  F4 = (t) => typeof t == "string",
  R0 = (t) => {
    if (Uv(t)) {
      Ud(t.length === 4);
      const [i, s, r, o] = t;
      return sr(i, s, r, o);
    } else if (F4(t)) return X4[t];
    return t;
  },
  Ml = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
function K4(t, i) {
  let s = new Set(),
    r = new Set(),
    o = !1,
    c = !1;
  const d = new WeakSet();
  let m = { delta: 0, timestamp: 0, isProcessing: !1 };
  function p(v) {
    (d.has(v) && (g.schedule(v), t()), v(m));
  }
  const g = {
    schedule: (v, y = !1, b = !1) => {
      const S = b && o ? s : r;
      return (y && d.add(v), S.has(v) || S.add(v), v);
    },
    cancel: (v) => {
      (r.delete(v), d.delete(v));
    },
    process: (v) => {
      if (((m = v), o)) {
        c = !0;
        return;
      }
      ((o = !0),
        ([s, r] = [r, s]),
        s.forEach(p),
        s.clear(),
        (o = !1),
        c && ((c = !1), g.process(v)));
    },
  };
  return g;
}
const Z4 = 40;
function Hv(t, i) {
  let s = !1,
    r = !0;
  const o = { delta: 0, timestamp: 0, isProcessing: !1 },
    c = () => (s = !0),
    d = Ml.reduce((R, U) => ((R[U] = K4(c)), R), {}),
    {
      setup: m,
      read: p,
      resolveKeyframes: g,
      preUpdate: v,
      update: y,
      preRender: b,
      render: T,
      postRender: S,
    } = d,
    C = () => {
      const R = Nn.useManualTiming ? o.timestamp : performance.now();
      ((s = !1),
        Nn.useManualTiming ||
          (o.delta = r ? 1e3 / 60 : Math.max(Math.min(R - o.timestamp, Z4), 1)),
        (o.timestamp = R),
        (o.isProcessing = !0),
        m.process(o),
        p.process(o),
        g.process(o),
        v.process(o),
        y.process(o),
        b.process(o),
        T.process(o),
        S.process(o),
        (o.isProcessing = !1),
        s && i && ((r = !1), t(C)));
    },
    O = () => {
      ((s = !0), (r = !0), o.isProcessing || t(C));
    };
  return {
    schedule: Ml.reduce((R, U) => {
      const z = d[U];
      return (
        (R[U] = (F, Z = !1, H = !1) => (s || O(), z.schedule(F, Z, H))),
        R
      );
    }, {}),
    cancel: (R) => {
      for (let U = 0; U < Ml.length; U++) d[Ml[U]].cancel(R);
    },
    state: o,
    steps: d,
  };
}
const {
  schedule: Le,
  cancel: si,
  state: at,
  steps: Nu,
} = Hv(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Ht, !0);
let Ll;
function Q4() {
  Ll = void 0;
}
const vt = {
    now: () => (
      Ll === void 0 &&
        vt.set(
          at.isProcessing || Nn.useManualTiming
            ? at.timestamp
            : performance.now(),
        ),
      Ll
    ),
    set: (t) => {
      ((Ll = t), queueMicrotask(Q4));
    },
  },
  Gv = (t) => (i) => typeof i == "string" && i.startsWith(t),
  Id = Gv("--"),
  W4 = Gv("var(--"),
  Xd = (t) => (W4(t) ? $4.test(t.split("/*")[0].trim()) : !1),
  $4 =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
  Da = {
    test: (t) => typeof t == "number",
    parse: parseFloat,
    transform: (t) => t,
  },
  Zs = { ...Da, transform: (t) => Cn(0, 1, t) },
  El = { ...Da, default: 1 },
  Hs = (t) => Math.round(t * 1e5) / 1e5,
  Fd = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function J4(t) {
  return t == null;
}
const ew =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Kd = (t, i) => (s) =>
    !!(
      (typeof s == "string" && ew.test(s) && s.startsWith(t)) ||
      (i && !J4(s) && Object.prototype.hasOwnProperty.call(s, i))
    ),
  qv = (t, i, s) => (r) => {
    if (typeof r != "string") return r;
    const [o, c, d, m] = r.match(Fd);
    return {
      [t]: parseFloat(o),
      [i]: parseFloat(c),
      [s]: parseFloat(d),
      alpha: m !== void 0 ? parseFloat(m) : 1,
    };
  },
  tw = (t) => Cn(0, 255, t),
  Ru = { ...Da, transform: (t) => Math.round(tw(t)) },
  Di = {
    test: Kd("rgb", "red"),
    parse: qv("red", "green", "blue"),
    transform: ({ red: t, green: i, blue: s, alpha: r = 1 }) =>
      "rgba(" +
      Ru.transform(t) +
      ", " +
      Ru.transform(i) +
      ", " +
      Ru.transform(s) +
      ", " +
      Hs(Zs.transform(r)) +
      ")",
  };
function nw(t) {
  let i = "",
    s = "",
    r = "",
    o = "";
  return (
    t.length > 5
      ? ((i = t.substring(1, 3)),
        (s = t.substring(3, 5)),
        (r = t.substring(5, 7)),
        (o = t.substring(7, 9)))
      : ((i = t.substring(1, 2)),
        (s = t.substring(2, 3)),
        (r = t.substring(3, 4)),
        (o = t.substring(4, 5)),
        (i += i),
        (s += s),
        (r += r),
        (o += o)),
    {
      red: parseInt(i, 16),
      green: parseInt(s, 16),
      blue: parseInt(r, 16),
      alpha: o ? parseInt(o, 16) / 255 : 1,
    }
  );
}
const td = { test: Kd("#"), parse: nw, transform: Di.transform },
  rr = (t) => ({
    test: (i) =>
      typeof i == "string" && i.endsWith(t) && i.split(" ").length === 1,
    parse: parseFloat,
    transform: (i) => `${i}${t}`,
  }),
  ni = rr("deg"),
  nn = rr("%"),
  ue = rr("px"),
  iw = rr("vh"),
  aw = rr("vw"),
  D0 = {
    ...nn,
    parse: (t) => nn.parse(t) / 100,
    transform: (t) => nn.transform(t * 100),
  },
  wa = {
    test: Kd("hsl", "hue"),
    parse: qv("hue", "saturation", "lightness"),
    transform: ({ hue: t, saturation: i, lightness: s, alpha: r = 1 }) =>
      "hsla(" +
      Math.round(t) +
      ", " +
      nn.transform(Hs(i)) +
      ", " +
      nn.transform(Hs(s)) +
      ", " +
      Hs(Zs.transform(r)) +
      ")",
  },
  Ke = {
    test: (t) => Di.test(t) || td.test(t) || wa.test(t),
    parse: (t) =>
      Di.test(t) ? Di.parse(t) : wa.test(t) ? wa.parse(t) : td.parse(t),
    transform: (t) =>
      typeof t == "string"
        ? t
        : t.hasOwnProperty("red")
          ? Di.transform(t)
          : wa.transform(t),
    getAnimatableNone: (t) => {
      const i = Ke.parse(t);
      return ((i.alpha = 0), Ke.transform(i));
    },
  },
  sw =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function rw(t) {
  return (
    isNaN(t) &&
    typeof t == "string" &&
    (t.match(Fd)?.length || 0) + (t.match(sw)?.length || 0) > 0
  );
}
const Yv = "number",
  Iv = "color",
  lw = "var",
  ow = "var(",
  O0 = "${}",
  cw =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Qs(t) {
  const i = t.toString(),
    s = [],
    r = { color: [], number: [], var: [] },
    o = [];
  let c = 0;
  const m = i
    .replace(
      cw,
      (p) => (
        Ke.test(p)
          ? (r.color.push(c), o.push(Iv), s.push(Ke.parse(p)))
          : p.startsWith(ow)
            ? (r.var.push(c), o.push(lw), s.push(p))
            : (r.number.push(c), o.push(Yv), s.push(parseFloat(p))),
        ++c,
        O0
      ),
    )
    .split(O0);
  return { values: s, split: m, indexes: r, types: o };
}
function Xv(t) {
  return Qs(t).values;
}
function Fv(t) {
  const { split: i, types: s } = Qs(t),
    r = i.length;
  return (o) => {
    let c = "";
    for (let d = 0; d < r; d++)
      if (((c += i[d]), o[d] !== void 0)) {
        const m = s[d];
        m === Yv
          ? (c += Hs(o[d]))
          : m === Iv
            ? (c += Ke.transform(o[d]))
            : (c += o[d]);
      }
    return c;
  };
}
const uw = (t) =>
  typeof t == "number" ? 0 : Ke.test(t) ? Ke.getAnimatableNone(t) : t;
function dw(t) {
  const i = Xv(t);
  return Fv(t)(i.map(uw));
}
const ri = {
  test: rw,
  parse: Xv,
  createTransformer: Fv,
  getAnimatableNone: dw,
};
function Du(t, i, s) {
  return (
    s < 0 && (s += 1),
    s > 1 && (s -= 1),
    s < 1 / 6
      ? t + (i - t) * 6 * s
      : s < 1 / 2
        ? i
        : s < 2 / 3
          ? t + (i - t) * (2 / 3 - s) * 6
          : t
  );
}
function fw({ hue: t, saturation: i, lightness: s, alpha: r }) {
  ((t /= 360), (i /= 100), (s /= 100));
  let o = 0,
    c = 0,
    d = 0;
  if (!i) o = c = d = s;
  else {
    const m = s < 0.5 ? s * (1 + i) : s + i - s * i,
      p = 2 * s - m;
    ((o = Du(p, m, t + 1 / 3)), (c = Du(p, m, t)), (d = Du(p, m, t - 1 / 3)));
  }
  return {
    red: Math.round(o * 255),
    green: Math.round(c * 255),
    blue: Math.round(d * 255),
    alpha: r,
  };
}
function Hl(t, i) {
  return (s) => (s > 0 ? i : t);
}
const Be = (t, i, s) => t + (i - t) * s,
  Ou = (t, i, s) => {
    const r = t * t,
      o = s * (i * i - r) + r;
    return o < 0 ? 0 : Math.sqrt(o);
  },
  hw = [td, Di, wa],
  mw = (t) => hw.find((i) => i.test(t));
function P0(t) {
  const i = mw(t);
  if (!i) return !1;
  let s = i.parse(t);
  return (i === wa && (s = fw(s)), s);
}
const z0 = (t, i) => {
    const s = P0(t),
      r = P0(i);
    if (!s || !r) return Hl(t, i);
    const o = { ...s };
    return (c) => (
      (o.red = Ou(s.red, r.red, c)),
      (o.green = Ou(s.green, r.green, c)),
      (o.blue = Ou(s.blue, r.blue, c)),
      (o.alpha = Be(s.alpha, r.alpha, c)),
      Di.transform(o)
    );
  },
  nd = new Set(["none", "hidden"]);
function pw(t, i) {
  return nd.has(t) ? (s) => (s <= 0 ? t : i) : (s) => (s >= 1 ? i : t);
}
function gw(t, i) {
  return (s) => Be(t, i, s);
}
function Zd(t) {
  return typeof t == "number"
    ? gw
    : typeof t == "string"
      ? Xd(t)
        ? Hl
        : Ke.test(t)
          ? z0
          : xw
      : Array.isArray(t)
        ? Kv
        : typeof t == "object"
          ? Ke.test(t)
            ? z0
            : vw
          : Hl;
}
function Kv(t, i) {
  const s = [...t],
    r = s.length,
    o = t.map((c, d) => Zd(c)(c, i[d]));
  return (c) => {
    for (let d = 0; d < r; d++) s[d] = o[d](c);
    return s;
  };
}
function vw(t, i) {
  const s = { ...t, ...i },
    r = {};
  for (const o in s)
    t[o] !== void 0 && i[o] !== void 0 && (r[o] = Zd(t[o])(t[o], i[o]));
  return (o) => {
    for (const c in r) s[c] = r[c](o);
    return s;
  };
}
function yw(t, i) {
  const s = [],
    r = { color: 0, var: 0, number: 0 };
  for (let o = 0; o < i.values.length; o++) {
    const c = i.types[o],
      d = t.indexes[c][r[c]],
      m = t.values[d] ?? 0;
    ((s[o] = m), r[c]++);
  }
  return s;
}
const xw = (t, i) => {
  const s = ri.createTransformer(i),
    r = Qs(t),
    o = Qs(i);
  return r.indexes.var.length === o.indexes.var.length &&
    r.indexes.color.length === o.indexes.color.length &&
    r.indexes.number.length >= o.indexes.number.length
    ? (nd.has(t) && !o.values.length) || (nd.has(i) && !r.values.length)
      ? pw(t, i)
      : ar(Kv(yw(r, o), o.values), s)
    : Hl(t, i);
};
function Zv(t, i, s) {
  return typeof t == "number" && typeof i == "number" && typeof s == "number"
    ? Be(t, i, s)
    : Zd(t)(t, i);
}
const bw = (t) => {
    const i = ({ timestamp: s }) => t(s);
    return {
      start: (s = !0) => Le.update(i, s),
      stop: () => si(i),
      now: () => (at.isProcessing ? at.timestamp : vt.now()),
    };
  },
  Qv = (t, i, s = 10) => {
    let r = "";
    const o = Math.max(Math.round(i / s), 2);
    for (let c = 0; c < o; c++)
      r += Math.round(t(c / (o - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`;
  },
  Gl = 2e4;
function Qd(t) {
  let i = 0;
  const s = 50;
  let r = t.next(i);
  for (; !r.done && i < Gl; ) ((i += s), (r = t.next(i)));
  return i >= Gl ? 1 / 0 : i;
}
function ww(t, i = 100, s) {
  const r = s({ ...t, keyframes: [0, i] }),
    o = Math.min(Qd(r), Gl);
  return {
    type: "keyframes",
    ease: (c) => r.next(o * c).value / i,
    duration: tn(o),
  };
}
const Sw = 5;
function Wv(t, i, s) {
  const r = Math.max(i - Sw, 0);
  return Rv(s - t(r), i - r);
}
const He = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  Pu = 0.001;
function Tw({
  duration: t = He.duration,
  bounce: i = He.bounce,
  velocity: s = He.velocity,
  mass: r = He.mass,
}) {
  let o,
    c,
    d = 1 - i;
  ((d = Cn(He.minDamping, He.maxDamping, d)),
    (t = Cn(He.minDuration, He.maxDuration, tn(t))),
    d < 1
      ? ((o = (g) => {
          const v = g * d,
            y = v * t,
            b = v - s,
            T = id(g, d),
            S = Math.exp(-y);
          return Pu - (b / T) * S;
        }),
        (c = (g) => {
          const y = g * d * t,
            b = y * s + s,
            T = Math.pow(d, 2) * Math.pow(g, 2) * t,
            S = Math.exp(-y),
            C = id(Math.pow(g, 2), d);
          return ((-o(g) + Pu > 0 ? -1 : 1) * ((b - T) * S)) / C;
        }))
      : ((o = (g) => {
          const v = Math.exp(-g * t),
            y = (g - s) * t + 1;
          return -Pu + v * y;
        }),
        (c = (g) => {
          const v = Math.exp(-g * t),
            y = (s - g) * (t * t);
          return v * y;
        })));
  const m = 5 / t,
    p = Ew(o, c, m);
  if (((t = en(t)), isNaN(p)))
    return { stiffness: He.stiffness, damping: He.damping, duration: t };
  {
    const g = Math.pow(p, 2) * r;
    return { stiffness: g, damping: d * 2 * Math.sqrt(r * g), duration: t };
  }
}
const Mw = 12;
function Ew(t, i, s) {
  let r = s;
  for (let o = 1; o < Mw; o++) r = r - t(r) / i(r);
  return r;
}
function id(t, i) {
  return t * Math.sqrt(1 - i * i);
}
const Aw = ["duration", "bounce"],
  jw = ["stiffness", "damping", "mass"];
function L0(t, i) {
  return i.some((s) => t[s] !== void 0);
}
function Cw(t) {
  let i = {
    velocity: He.velocity,
    stiffness: He.stiffness,
    damping: He.damping,
    mass: He.mass,
    isResolvedFromDuration: !1,
    ...t,
  };
  if (!L0(t, jw) && L0(t, Aw))
    if (t.visualDuration) {
      const s = t.visualDuration,
        r = (2 * Math.PI) / (s * 1.2),
        o = r * r,
        c = 2 * Cn(0.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(o);
      i = { ...i, mass: He.mass, stiffness: o, damping: c };
    } else {
      const s = Tw(t);
      ((i = { ...i, ...s, mass: He.mass }), (i.isResolvedFromDuration = !0));
    }
  return i;
}
function ql(t = He.visualDuration, i = He.bounce) {
  const s =
    typeof t != "object"
      ? { visualDuration: t, keyframes: [0, 1], bounce: i }
      : t;
  let { restSpeed: r, restDelta: o } = s;
  const c = s.keyframes[0],
    d = s.keyframes[s.keyframes.length - 1],
    m = { done: !1, value: c },
    {
      stiffness: p,
      damping: g,
      mass: v,
      duration: y,
      velocity: b,
      isResolvedFromDuration: T,
    } = Cw({ ...s, velocity: -tn(s.velocity || 0) }),
    S = b || 0,
    C = g / (2 * Math.sqrt(p * v)),
    O = d - c,
    M = tn(Math.sqrt(p / v)),
    D = Math.abs(O) < 5;
  (r || (r = D ? He.restSpeed.granular : He.restSpeed.default),
    o || (o = D ? He.restDelta.granular : He.restDelta.default));
  let R;
  if (C < 1) {
    const z = id(M, C);
    R = (F) => {
      const Z = Math.exp(-C * M * F);
      return (
        d - Z * (((S + C * M * O) / z) * Math.sin(z * F) + O * Math.cos(z * F))
      );
    };
  } else if (C === 1) R = (z) => d - Math.exp(-M * z) * (O + (S + M * O) * z);
  else {
    const z = M * Math.sqrt(C * C - 1);
    R = (F) => {
      const Z = Math.exp(-C * M * F),
        H = Math.min(z * F, 300);
      return (
        d - (Z * ((S + C * M * O) * Math.sinh(H) + z * O * Math.cosh(H))) / z
      );
    };
  }
  const U = {
    calculatedDuration: (T && y) || null,
    next: (z) => {
      const F = R(z);
      if (T) m.done = z >= y;
      else {
        let Z = z === 0 ? S : 0;
        C < 1 && (Z = z === 0 ? en(S) : Wv(R, z, F));
        const H = Math.abs(Z) <= r,
          I = Math.abs(d - F) <= o;
        m.done = H && I;
      }
      return ((m.value = m.done ? d : F), m);
    },
    toString: () => {
      const z = Math.min(Qd(U), Gl),
        F = Qv((Z) => U.next(z * Z).value, z, 30);
      return z + "ms " + F;
    },
    toTransition: () => {},
  };
  return U;
}
ql.applyToOptions = (t) => {
  const i = ww(t, 100, ql);
  return (
    (t.ease = i.ease),
    (t.duration = en(i.duration)),
    (t.type = "keyframes"),
    t
  );
};
function ad({
  keyframes: t,
  velocity: i = 0,
  power: s = 0.8,
  timeConstant: r = 325,
  bounceDamping: o = 10,
  bounceStiffness: c = 500,
  modifyTarget: d,
  min: m,
  max: p,
  restDelta: g = 0.5,
  restSpeed: v,
}) {
  const y = t[0],
    b = { done: !1, value: y },
    T = (H) => (m !== void 0 && H < m) || (p !== void 0 && H > p),
    S = (H) =>
      m === void 0
        ? p
        : p === void 0 || Math.abs(m - H) < Math.abs(p - H)
          ? m
          : p;
  let C = s * i;
  const O = y + C,
    M = d === void 0 ? O : d(O);
  M !== O && (C = M - y);
  const D = (H) => -C * Math.exp(-H / r),
    R = (H) => M + D(H),
    U = (H) => {
      const I = D(H),
        Q = R(H);
      ((b.done = Math.abs(I) <= g), (b.value = b.done ? M : Q));
    };
  let z, F;
  const Z = (H) => {
    T(b.value) &&
      ((z = H),
      (F = ql({
        keyframes: [b.value, S(b.value)],
        velocity: Wv(R, H, b.value),
        damping: o,
        stiffness: c,
        restDelta: g,
        restSpeed: v,
      })));
  };
  return (
    Z(0),
    {
      calculatedDuration: null,
      next: (H) => {
        let I = !1;
        return (
          !F && z === void 0 && ((I = !0), U(H), Z(H)),
          z !== void 0 && H >= z ? F.next(H - z) : (!I && U(H), b)
        );
      },
    }
  );
}
function Nw(t, i, s) {
  const r = [],
    o = s || Nn.mix || Zv,
    c = t.length - 1;
  for (let d = 0; d < c; d++) {
    let m = o(t[d], t[d + 1]);
    if (i) {
      const p = Array.isArray(i) ? i[d] || Ht : i;
      m = ar(p, m);
    }
    r.push(m);
  }
  return r;
}
function Rw(t, i, { clamp: s = !0, ease: r, mixer: o } = {}) {
  const c = t.length;
  if ((Ud(c === i.length), c === 1)) return () => i[0];
  if (c === 2 && i[0] === i[1]) return () => i[1];
  const d = t[0] === t[1];
  t[0] > t[c - 1] && ((t = [...t].reverse()), (i = [...i].reverse()));
  const m = Nw(i, r, o),
    p = m.length,
    g = (v) => {
      if (d && v < t[0]) return i[0];
      let y = 0;
      if (p > 1) for (; y < t.length - 2 && !(v < t[y + 1]); y++);
      const b = Ks(t[y], t[y + 1], v);
      return m[y](b);
    };
  return s ? (v) => g(Cn(t[0], t[c - 1], v)) : g;
}
function Dw(t, i) {
  const s = t[t.length - 1];
  for (let r = 1; r <= i; r++) {
    const o = Ks(0, i, r);
    t.push(Be(s, 1, o));
  }
}
function Ow(t) {
  const i = [0];
  return (Dw(i, t.length - 1), i);
}
function Pw(t, i) {
  return t.map((s) => s * i);
}
function zw(t, i) {
  return t.map(() => i || _v).splice(0, t.length - 1);
}
function Gs({
  duration: t = 300,
  keyframes: i,
  times: s,
  ease: r = "easeInOut",
}) {
  const o = I4(r) ? r.map(R0) : R0(r),
    c = { done: !1, value: i[0] },
    d = Pw(s && s.length === i.length ? s : Ow(i), t),
    m = Rw(d, i, { ease: Array.isArray(o) ? o : zw(i, o) });
  return {
    calculatedDuration: t,
    next: (p) => ((c.value = m(p)), (c.done = p >= t), c),
  };
}
const Lw = (t) => t !== null;
function Wd(t, { repeat: i, repeatType: s = "loop" }, r, o = 1) {
  const c = t.filter(Lw),
    m = o < 0 || (i && s !== "loop" && i % 2 === 1) ? 0 : c.length - 1;
  return !m || r === void 0 ? c[m] : r;
}
const kw = { decay: ad, inertia: ad, tween: Gs, keyframes: Gs, spring: ql };
function $v(t) {
  typeof t.type == "string" && (t.type = kw[t.type]);
}
class $d {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((i) => {
      this.resolve = i;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(i, s) {
    return this.finished.then(i, s);
  }
}
const Bw = (t) => t / 100;
class Jd extends $d {
  constructor(i) {
    (super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.stop = () => {
        const { motionValue: s } = this.options;
        (s && s.updatedAt !== vt.now() && this.tick(vt.now()),
          (this.isStopped = !0),
          this.state !== "idle" && (this.teardown(), this.options.onStop?.()));
      }),
      (this.options = i),
      this.initAnimation(),
      this.play(),
      i.autoplay === !1 && this.pause());
  }
  initAnimation() {
    const { options: i } = this;
    $v(i);
    const {
      type: s = Gs,
      repeat: r = 0,
      repeatDelay: o = 0,
      repeatType: c,
      velocity: d = 0,
    } = i;
    let { keyframes: m } = i;
    const p = s || Gs;
    p !== Gs &&
      typeof m[0] != "number" &&
      ((this.mixKeyframes = ar(Bw, Zv(m[0], m[1]))), (m = [0, 100]));
    const g = p({ ...i, keyframes: m });
    (c === "mirror" &&
      (this.mirroredGenerator = p({
        ...i,
        keyframes: [...m].reverse(),
        velocity: -d,
      })),
      g.calculatedDuration === null && (g.calculatedDuration = Qd(g)));
    const { calculatedDuration: v } = g;
    ((this.calculatedDuration = v),
      (this.resolvedDuration = v + o),
      (this.totalDuration = this.resolvedDuration * (r + 1) - o),
      (this.generator = g));
  }
  updateTime(i) {
    const s = Math.round(i - this.startTime) * this.playbackSpeed;
    this.holdTime !== null
      ? (this.currentTime = this.holdTime)
      : (this.currentTime = s);
  }
  tick(i, s = !1) {
    const {
      generator: r,
      totalDuration: o,
      mixKeyframes: c,
      mirroredGenerator: d,
      resolvedDuration: m,
      calculatedDuration: p,
    } = this;
    if (this.startTime === null) return r.next(0);
    const {
      delay: g = 0,
      keyframes: v,
      repeat: y,
      repeatType: b,
      repeatDelay: T,
      type: S,
      onUpdate: C,
      finalKeyframe: O,
    } = this.options;
    (this.speed > 0
      ? (this.startTime = Math.min(this.startTime, i))
      : this.speed < 0 &&
        (this.startTime = Math.min(i - o / this.speed, this.startTime)),
      s ? (this.currentTime = i) : this.updateTime(i));
    const M = this.currentTime - g * (this.playbackSpeed >= 0 ? 1 : -1),
      D = this.playbackSpeed >= 0 ? M < 0 : M > o;
    ((this.currentTime = Math.max(M, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = o));
    let R = this.currentTime,
      U = r;
    if (y) {
      const H = Math.min(this.currentTime, o) / m;
      let I = Math.floor(H),
        Q = H % 1;
      (!Q && H >= 1 && (Q = 1),
        Q === 1 && I--,
        (I = Math.min(I, y + 1)),
        !!(I % 2) &&
          (b === "reverse"
            ? ((Q = 1 - Q), T && (Q -= T / m))
            : b === "mirror" && (U = d)),
        (R = Cn(0, 1, Q) * m));
    }
    const z = D ? { done: !1, value: v[0] } : U.next(R);
    c && (z.value = c(z.value));
    let { done: F } = z;
    !D &&
      p !== null &&
      (F =
        this.playbackSpeed >= 0
          ? this.currentTime >= o
          : this.currentTime <= 0);
    const Z =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && F));
    return (
      Z && S !== ad && (z.value = Wd(v, this.options, O, this.speed)),
      C && C(z.value),
      Z && this.finish(),
      z
    );
  }
  then(i, s) {
    return this.finished.then(i, s);
  }
  get duration() {
    return tn(this.calculatedDuration);
  }
  get time() {
    return tn(this.currentTime);
  }
  set time(i) {
    ((i = en(i)),
      (this.currentTime = i),
      this.startTime === null ||
      this.holdTime !== null ||
      this.playbackSpeed === 0
        ? (this.holdTime = i)
        : this.driver &&
          (this.startTime = this.driver.now() - i / this.playbackSpeed),
      this.driver?.start(!1));
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(i) {
    this.updateTime(vt.now());
    const s = this.playbackSpeed !== i;
    ((this.playbackSpeed = i), s && (this.time = tn(this.currentTime)));
  }
  play() {
    if (this.isStopped) return;
    const { driver: i = bw, startTime: s } = this.options;
    (this.driver || (this.driver = i((o) => this.tick(o))),
      this.options.onPlay?.());
    const r = this.driver.now();
    (this.state === "finished"
      ? (this.updateFinished(), (this.startTime = r))
      : this.holdTime !== null
        ? (this.startTime = r - this.holdTime)
        : this.startTime || (this.startTime = s ?? r),
      this.state === "finished" &&
        this.speed < 0 &&
        (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start());
  }
  pause() {
    ((this.state = "paused"),
      this.updateTime(vt.now()),
      (this.holdTime = this.currentTime));
  }
  complete() {
    (this.state !== "running" && this.play(),
      (this.state = "finished"),
      (this.holdTime = null));
  }
  finish() {
    (this.notifyFinished(),
      this.teardown(),
      (this.state = "finished"),
      this.options.onComplete?.());
  }
  cancel() {
    ((this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown(),
      this.options.onCancel?.());
  }
  teardown() {
    ((this.state = "idle"),
      this.stopDriver(),
      (this.startTime = this.holdTime = null));
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(i) {
    return ((this.startTime = 0), this.tick(i, !0));
  }
  attachTimeline(i) {
    return (
      this.options.allowFlatten &&
        ((this.options.type = "keyframes"),
        (this.options.ease = "linear"),
        this.initAnimation()),
      this.driver?.stop(),
      i.observe(this)
    );
  }
}
function Vw(t) {
  for (let i = 1; i < t.length; i++) t[i] ?? (t[i] = t[i - 1]);
}
const Oi = (t) => (t * 180) / Math.PI,
  sd = (t) => {
    const i = Oi(Math.atan2(t[1], t[0]));
    return rd(i);
  },
  _w = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
    rotate: sd,
    rotateZ: sd,
    skewX: (t) => Oi(Math.atan(t[1])),
    skewY: (t) => Oi(Math.atan(t[2])),
    skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2,
  },
  rd = (t) => ((t = t % 360), t < 0 && (t += 360), t),
  k0 = sd,
  B0 = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]),
  V0 = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]),
  Uw = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: B0,
    scaleY: V0,
    scale: (t) => (B0(t) + V0(t)) / 2,
    rotateX: (t) => rd(Oi(Math.atan2(t[6], t[5]))),
    rotateY: (t) => rd(Oi(Math.atan2(-t[2], t[0]))),
    rotateZ: k0,
    rotate: k0,
    skewX: (t) => Oi(Math.atan(t[4])),
    skewY: (t) => Oi(Math.atan(t[1])),
    skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2,
  };
function ld(t) {
  return t.includes("scale") ? 1 : 0;
}
function od(t, i) {
  if (!t || t === "none") return ld(i);
  const s = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let r, o;
  if (s) ((r = Uw), (o = s));
  else {
    const m = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    ((r = _w), (o = m));
  }
  if (!o) return ld(i);
  const c = r[i],
    d = o[1].split(",").map(Gw);
  return typeof c == "function" ? c(d) : d[c];
}
const Hw = (t, i) => {
  const { transform: s = "none" } = getComputedStyle(t);
  return od(s, i);
};
function Gw(t) {
  return parseFloat(t.trim());
}
const Oa = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  Pa = new Set(Oa),
  _0 = (t) => t === Da || t === ue,
  qw = new Set(["x", "y", "z"]),
  Yw = Oa.filter((t) => !qw.has(t));
function Iw(t) {
  const i = [];
  return (
    Yw.forEach((s) => {
      const r = t.getValue(s);
      r !== void 0 &&
        (i.push([s, r.get()]), r.set(s.startsWith("scale") ? 1 : 0));
    }),
    i
  );
}
const Pi = {
  width: ({ x: t }, { paddingLeft: i = "0", paddingRight: s = "0" }) =>
    t.max - t.min - parseFloat(i) - parseFloat(s),
  height: ({ y: t }, { paddingTop: i = "0", paddingBottom: s = "0" }) =>
    t.max - t.min - parseFloat(i) - parseFloat(s),
  top: (t, { top: i }) => parseFloat(i),
  left: (t, { left: i }) => parseFloat(i),
  bottom: ({ y: t }, { top: i }) => parseFloat(i) + (t.max - t.min),
  right: ({ x: t }, { left: i }) => parseFloat(i) + (t.max - t.min),
  x: (t, { transform: i }) => od(i, "x"),
  y: (t, { transform: i }) => od(i, "y"),
};
Pi.translateX = Pi.x;
Pi.translateY = Pi.y;
const zi = new Set();
let cd = !1,
  ud = !1,
  dd = !1;
function Jv() {
  if (ud) {
    const t = Array.from(zi).filter((r) => r.needsMeasurement),
      i = new Set(t.map((r) => r.element)),
      s = new Map();
    (i.forEach((r) => {
      const o = Iw(r);
      o.length && (s.set(r, o), r.render());
    }),
      t.forEach((r) => r.measureInitialState()),
      i.forEach((r) => {
        r.render();
        const o = s.get(r);
        o &&
          o.forEach(([c, d]) => {
            r.getValue(c)?.set(d);
          });
      }),
      t.forEach((r) => r.measureEndState()),
      t.forEach((r) => {
        r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY);
      }));
  }
  ((ud = !1), (cd = !1), zi.forEach((t) => t.complete(dd)), zi.clear());
}
function e1() {
  zi.forEach((t) => {
    (t.readKeyframes(), t.needsMeasurement && (ud = !0));
  });
}
function Xw() {
  ((dd = !0), e1(), Jv(), (dd = !1));
}
class ef {
  constructor(i, s, r, o, c, d = !1) {
    ((this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...i]),
      (this.onComplete = s),
      (this.name = r),
      (this.motionValue = o),
      (this.element = c),
      (this.isAsync = d));
  }
  scheduleResolve() {
    ((this.state = "scheduled"),
      this.isAsync
        ? (zi.add(this),
          cd || ((cd = !0), Le.read(e1), Le.resolveKeyframes(Jv)))
        : (this.readKeyframes(), this.complete()));
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: i,
      name: s,
      element: r,
      motionValue: o,
    } = this;
    if (i[0] === null) {
      const c = o?.get(),
        d = i[i.length - 1];
      if (c !== void 0) i[0] = c;
      else if (r && s) {
        const m = r.readValue(s, d);
        m != null && (i[0] = m);
      }
      (i[0] === void 0 && (i[0] = d), o && c === void 0 && o.set(i[0]));
    }
    Vw(i);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(i = !1) {
    ((this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, i),
      zi.delete(this));
  }
  cancel() {
    this.state === "scheduled" && (zi.delete(this), (this.state = "pending"));
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const Fw = (t) => t.startsWith("--");
function Kw(t, i, s) {
  Fw(i) ? t.style.setProperty(i, s) : (t.style[i] = s);
}
const Zw = Hd(() => window.ScrollTimeline !== void 0),
  Qw = {};
function Ww(t, i) {
  const s = Hd(t);
  return () => Qw[i] ?? s();
}
const t1 = Ww(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  Bs = ([t, i, s, r]) => `cubic-bezier(${t}, ${i}, ${s}, ${r})`,
  U0 = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: Bs([0, 0.65, 0.55, 1]),
    circOut: Bs([0.55, 0, 1, 0.45]),
    backIn: Bs([0.31, 0.01, 0.66, -0.59]),
    backOut: Bs([0.33, 1.53, 0.69, 0.99]),
  };
function n1(t, i) {
  if (t)
    return typeof t == "function"
      ? t1()
        ? Qv(t, i)
        : "ease-out"
      : Uv(t)
        ? Bs(t)
        : Array.isArray(t)
          ? t.map((s) => n1(s, i) || U0.easeOut)
          : U0[t];
}
function $w(
  t,
  i,
  s,
  {
    delay: r = 0,
    duration: o = 300,
    repeat: c = 0,
    repeatType: d = "loop",
    ease: m = "easeOut",
    times: p,
  } = {},
  g = void 0,
) {
  const v = { [i]: s };
  p && (v.offset = p);
  const y = n1(m, o);
  Array.isArray(y) && (v.easing = y);
  const b = {
    delay: r,
    duration: o,
    easing: Array.isArray(y) ? "linear" : y,
    fill: "both",
    iterations: c + 1,
    direction: d === "reverse" ? "alternate" : "normal",
  };
  return (g && (b.pseudoElement = g), t.animate(v, b));
}
function i1(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function Jw({ type: t, ...i }) {
  return i1(t) && t1()
    ? t.applyToOptions(i)
    : (i.duration ?? (i.duration = 300), i.ease ?? (i.ease = "easeOut"), i);
}
class e3 extends $d {
  constructor(i) {
    if ((super(), (this.finishedTime = null), (this.isStopped = !1), !i))
      return;
    const {
      element: s,
      name: r,
      keyframes: o,
      pseudoElement: c,
      allowFlatten: d = !1,
      finalKeyframe: m,
      onComplete: p,
    } = i;
    ((this.isPseudoElement = !!c),
      (this.allowFlatten = d),
      (this.options = i),
      Ud(typeof i.type != "string"));
    const g = Jw(i);
    ((this.animation = $w(s, r, o, g, c)),
      g.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !c)) {
          const v = Wd(o, this.options, m, this.speed);
          (this.updateMotionValue ? this.updateMotionValue(v) : Kw(s, r, v),
            this.animation.cancel());
        }
        (p?.(), this.notifyFinished());
      }));
  }
  play() {
    this.isStopped ||
      (this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: i } = this;
    i === "idle" ||
      i === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    this.isPseudoElement || this.animation.commitStyles?.();
  }
  get duration() {
    const i = this.animation.effect?.getComputedTiming?.().duration || 0;
    return tn(Number(i));
  }
  get time() {
    return tn(Number(this.animation.currentTime) || 0);
  }
  set time(i) {
    ((this.finishedTime = null), (this.animation.currentTime = en(i)));
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(i) {
    (i < 0 && (this.finishedTime = null), (this.animation.playbackRate = i));
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return Number(this.animation.startTime);
  }
  set startTime(i) {
    this.animation.startTime = i;
  }
  attachTimeline({ timeline: i, observe: s }) {
    return (
      this.allowFlatten &&
        this.animation.effect?.updateTiming({ easing: "linear" }),
      (this.animation.onfinish = null),
      i && Zw() ? ((this.animation.timeline = i), Ht) : s(this)
    );
  }
}
const a1 = { anticipate: kv, backInOut: Lv, circInOut: Vv };
function t3(t) {
  return t in a1;
}
function n3(t) {
  typeof t.ease == "string" && t3(t.ease) && (t.ease = a1[t.ease]);
}
const H0 = 10;
class i3 extends e3 {
  constructor(i) {
    (n3(i),
      $v(i),
      super(i),
      i.startTime && (this.startTime = i.startTime),
      (this.options = i));
  }
  updateMotionValue(i) {
    const {
      motionValue: s,
      onUpdate: r,
      onComplete: o,
      element: c,
      ...d
    } = this.options;
    if (!s) return;
    if (i !== void 0) {
      s.set(i);
      return;
    }
    const m = new Jd({ ...d, autoplay: !1 }),
      p = en(this.finishedTime ?? this.time);
    (s.setWithVelocity(m.sample(p - H0).value, m.sample(p).value, H0),
      m.stop());
  }
}
const G0 = (t, i) =>
  i === "zIndex"
    ? !1
    : !!(
        typeof t == "number" ||
        Array.isArray(t) ||
        (typeof t == "string" &&
          (ri.test(t) || t === "0") &&
          !t.startsWith("url("))
      );
function a3(t) {
  const i = t[0];
  if (t.length === 1) return !0;
  for (let s = 0; s < t.length; s++) if (t[s] !== i) return !0;
}
function s3(t, i, s, r) {
  const o = t[0];
  if (o === null) return !1;
  if (i === "display" || i === "visibility") return !0;
  const c = t[t.length - 1],
    d = G0(o, i),
    m = G0(c, i);
  return !d || !m ? !1 : a3(t) || ((s === "spring" || i1(s)) && r);
}
function tf(t) {
  return Cv(t) && "offsetHeight" in t;
}
const r3 = new Set(["opacity", "clipPath", "filter", "transform"]),
  l3 = Hd(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function o3(t) {
  const {
    motionValue: i,
    name: s,
    repeatDelay: r,
    repeatType: o,
    damping: c,
    type: d,
  } = t;
  if (!tf(i?.owner?.current)) return !1;
  const { onUpdate: m, transformTemplate: p } = i.owner.getProps();
  return (
    l3() &&
    s &&
    r3.has(s) &&
    (s !== "transform" || !p) &&
    !m &&
    !r &&
    o !== "mirror" &&
    c !== 0 &&
    d !== "inertia"
  );
}
const c3 = 40;
class u3 extends $d {
  constructor({
    autoplay: i = !0,
    delay: s = 0,
    type: r = "keyframes",
    repeat: o = 0,
    repeatDelay: c = 0,
    repeatType: d = "loop",
    keyframes: m,
    name: p,
    motionValue: g,
    element: v,
    ...y
  }) {
    (super(),
      (this.stop = () => {
        (this._animation && (this._animation.stop(), this.stopTimeline?.()),
          this.keyframeResolver?.cancel());
      }),
      (this.createdAt = vt.now()));
    const b = {
        autoplay: i,
        delay: s,
        type: r,
        repeat: o,
        repeatDelay: c,
        repeatType: d,
        name: p,
        motionValue: g,
        element: v,
        ...y,
      },
      T = v?.KeyframeResolver || ef;
    ((this.keyframeResolver = new T(
      m,
      (S, C, O) => this.onKeyframesResolved(S, C, b, !O),
      p,
      g,
      v,
    )),
      this.keyframeResolver?.scheduleResolve());
  }
  onKeyframesResolved(i, s, r, o) {
    this.keyframeResolver = void 0;
    const {
      name: c,
      type: d,
      velocity: m,
      delay: p,
      isHandoff: g,
      onUpdate: v,
    } = r;
    ((this.resolvedAt = vt.now()),
      s3(i, c, d, m) ||
        ((Nn.instantAnimations || !p) && v?.(Wd(i, r, s)),
        (i[0] = i[i.length - 1]),
        (r.duration = 0),
        (r.repeat = 0)));
    const b = {
        startTime: o
          ? this.resolvedAt
            ? this.resolvedAt - this.createdAt > c3
              ? this.resolvedAt
              : this.createdAt
            : this.createdAt
          : void 0,
        finalKeyframe: s,
        ...r,
        keyframes: i,
      },
      T =
        !g && o3(b)
          ? new i3({ ...b, element: b.motionValue.owner.current })
          : new Jd(b);
    (T.finished.then(() => this.notifyFinished()).catch(Ht),
      this.pendingTimeline &&
        ((this.stopTimeline = T.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = T));
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(i, s) {
    return this.finished.finally(i).then(() => {});
  }
  get animation() {
    return (
      this._animation || (this.keyframeResolver?.resume(), Xw()),
      this._animation
    );
  }
  get duration() {
    return this.animation.duration;
  }
  get time() {
    return this.animation.time;
  }
  set time(i) {
    this.animation.time = i;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(i) {
    this.animation.speed = i;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(i) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(i))
        : (this.pendingTimeline = i),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    (this._animation && this.animation.cancel(),
      this.keyframeResolver?.cancel());
  }
}
const d3 = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function f3(t) {
  const i = d3.exec(t);
  if (!i) return [,];
  const [, s, r, o] = i;
  return [`--${s ?? r}`, o];
}
function s1(t, i, s = 1) {
  const [r, o] = f3(t);
  if (!r) return;
  const c = window.getComputedStyle(i).getPropertyValue(r);
  if (c) {
    const d = c.trim();
    return jv(d) ? parseFloat(d) : d;
  }
  return Xd(o) ? s1(o, i, s + 1) : o;
}
function nf(t, i) {
  return t?.[i] ?? t?.default ?? t;
}
const r1 = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...Oa,
  ]),
  h3 = { test: (t) => t === "auto", parse: (t) => t },
  l1 = (t) => (i) => i.test(t),
  o1 = [Da, ue, nn, ni, aw, iw, h3],
  q0 = (t) => o1.find(l1(t));
function m3(t) {
  return typeof t == "number"
    ? t === 0
    : t !== null
      ? t === "none" || t === "0" || Nv(t)
      : !0;
}
const p3 = new Set(["brightness", "contrast", "saturate", "opacity"]);
function g3(t) {
  const [i, s] = t.slice(0, -1).split("(");
  if (i === "drop-shadow") return t;
  const [r] = s.match(Fd) || [];
  if (!r) return t;
  const o = s.replace(r, "");
  let c = p3.has(i) ? 1 : 0;
  return (r !== s && (c *= 100), i + "(" + c + o + ")");
}
const v3 = /\b([a-z-]*)\(.*?\)/gu,
  fd = {
    ...ri,
    getAnimatableNone: (t) => {
      const i = t.match(v3);
      return i ? i.map(g3).join(" ") : t;
    },
  },
  Y0 = { ...Da, transform: Math.round },
  y3 = {
    rotate: ni,
    rotateX: ni,
    rotateY: ni,
    rotateZ: ni,
    scale: El,
    scaleX: El,
    scaleY: El,
    scaleZ: El,
    skew: ni,
    skewX: ni,
    skewY: ni,
    distance: ue,
    translateX: ue,
    translateY: ue,
    translateZ: ue,
    x: ue,
    y: ue,
    z: ue,
    perspective: ue,
    transformPerspective: ue,
    opacity: Zs,
    originX: D0,
    originY: D0,
    originZ: ue,
  },
  af = {
    borderWidth: ue,
    borderTopWidth: ue,
    borderRightWidth: ue,
    borderBottomWidth: ue,
    borderLeftWidth: ue,
    borderRadius: ue,
    radius: ue,
    borderTopLeftRadius: ue,
    borderTopRightRadius: ue,
    borderBottomRightRadius: ue,
    borderBottomLeftRadius: ue,
    width: ue,
    maxWidth: ue,
    height: ue,
    maxHeight: ue,
    top: ue,
    right: ue,
    bottom: ue,
    left: ue,
    padding: ue,
    paddingTop: ue,
    paddingRight: ue,
    paddingBottom: ue,
    paddingLeft: ue,
    margin: ue,
    marginTop: ue,
    marginRight: ue,
    marginBottom: ue,
    marginLeft: ue,
    backgroundPositionX: ue,
    backgroundPositionY: ue,
    ...y3,
    zIndex: Y0,
    fillOpacity: Zs,
    strokeOpacity: Zs,
    numOctaves: Y0,
  },
  x3 = {
    ...af,
    color: Ke,
    backgroundColor: Ke,
    outlineColor: Ke,
    fill: Ke,
    stroke: Ke,
    borderColor: Ke,
    borderTopColor: Ke,
    borderRightColor: Ke,
    borderBottomColor: Ke,
    borderLeftColor: Ke,
    filter: fd,
    WebkitFilter: fd,
  },
  c1 = (t) => x3[t];
function u1(t, i) {
  let s = c1(t);
  return (
    s !== fd && (s = ri),
    s.getAnimatableNone ? s.getAnimatableNone(i) : void 0
  );
}
const b3 = new Set(["auto", "none", "0"]);
function w3(t, i, s) {
  let r = 0,
    o;
  for (; r < t.length && !o; ) {
    const c = t[r];
    (typeof c == "string" && !b3.has(c) && Qs(c).values.length && (o = t[r]),
      r++);
  }
  if (o && s) for (const c of i) t[c] = u1(s, o);
}
class S3 extends ef {
  constructor(i, s, r, o, c) {
    super(i, s, r, o, c, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: i, element: s, name: r } = this;
    if (!s || !s.current) return;
    super.readKeyframes();
    for (let p = 0; p < i.length; p++) {
      let g = i[p];
      if (typeof g == "string" && ((g = g.trim()), Xd(g))) {
        const v = s1(g, s.current);
        (v !== void 0 && (i[p] = v),
          p === i.length - 1 && (this.finalKeyframe = g));
      }
    }
    if ((this.resolveNoneKeyframes(), !r1.has(r) || i.length !== 2)) return;
    const [o, c] = i,
      d = q0(o),
      m = q0(c);
    if (d !== m)
      if (_0(d) && _0(m))
        for (let p = 0; p < i.length; p++) {
          const g = i[p];
          typeof g == "string" && (i[p] = parseFloat(g));
        }
      else Pi[r] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: i, name: s } = this,
      r = [];
    for (let o = 0; o < i.length; o++) (i[o] === null || m3(i[o])) && r.push(o);
    r.length && w3(i, r, s);
  }
  measureInitialState() {
    const { element: i, unresolvedKeyframes: s, name: r } = this;
    if (!i || !i.current) return;
    (r === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = Pi[r](
        i.measureViewportBox(),
        window.getComputedStyle(i.current),
      )),
      (s[0] = this.measuredOrigin));
    const o = s[s.length - 1];
    o !== void 0 && i.getValue(r, o).jump(o, !1);
  }
  measureEndState() {
    const { element: i, name: s, unresolvedKeyframes: r } = this;
    if (!i || !i.current) return;
    const o = i.getValue(s);
    o && o.jump(this.measuredOrigin, !1);
    const c = r.length - 1,
      d = r[c];
    ((r[c] = Pi[s](i.measureViewportBox(), window.getComputedStyle(i.current))),
      d !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = d),
      this.removedTransforms?.length &&
        this.removedTransforms.forEach(([m, p]) => {
          i.getValue(m).set(p);
        }),
      this.resolveNoneKeyframes());
  }
}
function T3(t, i, s) {
  if (t instanceof EventTarget) return [t];
  if (typeof t == "string") {
    let r = document;
    const o = s?.[t] ?? r.querySelectorAll(t);
    return o ? Array.from(o) : [];
  }
  return Array.from(t);
}
const d1 = (t, i) => (i && typeof t == "number" ? i.transform(t) : t),
  I0 = 30,
  M3 = (t) => !isNaN(parseFloat(t));
class E3 {
  constructor(i, s = {}) {
    ((this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (r, o = !0) => {
        const c = vt.now();
        if (
          (this.updatedAt !== c && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(r),
          this.current !== this.prev &&
            (this.events.change?.notify(this.current), this.dependents))
        )
          for (const d of this.dependents) d.dirty();
        o && this.events.renderRequest?.notify(this.current);
      }),
      (this.hasAnimated = !1),
      this.setCurrent(i),
      (this.owner = s.owner));
  }
  setCurrent(i) {
    ((this.current = i),
      (this.updatedAt = vt.now()),
      this.canTrackVelocity === null &&
        i !== void 0 &&
        (this.canTrackVelocity = M3(this.current)));
  }
  setPrevFrameValue(i = this.current) {
    ((this.prevFrameValue = i), (this.prevUpdatedAt = this.updatedAt));
  }
  onChange(i) {
    return this.on("change", i);
  }
  on(i, s) {
    this.events[i] || (this.events[i] = new Gd());
    const r = this.events[i].add(s);
    return i === "change"
      ? () => {
          (r(),
            Le.read(() => {
              this.events.change.getSize() || this.stop();
            }));
        }
      : r;
  }
  clearListeners() {
    for (const i in this.events) this.events[i].clear();
  }
  attach(i, s) {
    ((this.passiveEffect = i), (this.stopPassiveEffect = s));
  }
  set(i, s = !0) {
    !s || !this.passiveEffect
      ? this.updateAndNotify(i, s)
      : this.passiveEffect(i, this.updateAndNotify);
  }
  setWithVelocity(i, s, r) {
    (this.set(s),
      (this.prev = void 0),
      (this.prevFrameValue = i),
      (this.prevUpdatedAt = this.updatedAt - r));
  }
  jump(i, s = !0) {
    (this.updateAndNotify(i),
      (this.prev = i),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      s && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(i) {
    (this.dependents || (this.dependents = new Set()), this.dependents.add(i));
  }
  removeDependent(i) {
    this.dependents && this.dependents.delete(i);
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const i = vt.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      i - this.updatedAt > I0
    )
      return 0;
    const s = Math.min(this.updatedAt - this.prevUpdatedAt, I0);
    return Rv(parseFloat(this.current) - parseFloat(this.prevFrameValue), s);
  }
  start(i) {
    return (
      this.stop(),
      new Promise((s) => {
        ((this.hasAnimated = !0),
          (this.animation = i(s)),
          this.events.animationStart && this.events.animationStart.notify());
      }).then(() => {
        (this.events.animationComplete &&
          this.events.animationComplete.notify(),
          this.clearAnimation());
      })
    );
  }
  stop() {
    (this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation());
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    (this.dependents?.clear(),
      this.events.destroy?.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
}
function ja(t, i) {
  return new E3(t, i);
}
const { schedule: sf } = Hv(queueMicrotask, !1),
  It = { x: !1, y: !1 };
function f1() {
  return It.x || It.y;
}
function A3(t) {
  return t === "x" || t === "y"
    ? It[t]
      ? null
      : ((It[t] = !0),
        () => {
          It[t] = !1;
        })
    : It.x || It.y
      ? null
      : ((It.x = It.y = !0),
        () => {
          It.x = It.y = !1;
        });
}
function h1(t, i) {
  const s = T3(t),
    r = new AbortController(),
    o = { passive: !0, ...i, signal: r.signal };
  return [s, o, () => r.abort()];
}
function X0(t) {
  return !(t.pointerType === "touch" || f1());
}
function j3(t, i, s = {}) {
  const [r, o, c] = h1(t, s),
    d = (m) => {
      if (!X0(m)) return;
      const { target: p } = m,
        g = i(p, m);
      if (typeof g != "function" || !p) return;
      const v = (y) => {
        X0(y) && (g(y), p.removeEventListener("pointerleave", v));
      };
      p.addEventListener("pointerleave", v, o);
    };
  return (
    r.forEach((m) => {
      m.addEventListener("pointerenter", d, o);
    }),
    c
  );
}
const m1 = (t, i) => (i ? (t === i ? !0 : m1(t, i.parentElement)) : !1),
  rf = (t) =>
    t.pointerType === "mouse"
      ? typeof t.button != "number" || t.button <= 0
      : t.isPrimary !== !1,
  C3 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function N3(t) {
  return C3.has(t.tagName) || t.tabIndex !== -1;
}
const kl = new WeakSet();
function F0(t) {
  return (i) => {
    i.key === "Enter" && t(i);
  };
}
function zu(t, i) {
  t.dispatchEvent(
    new PointerEvent("pointer" + i, { isPrimary: !0, bubbles: !0 }),
  );
}
const R3 = (t, i) => {
  const s = t.currentTarget;
  if (!s) return;
  const r = F0(() => {
    if (kl.has(s)) return;
    zu(s, "down");
    const o = F0(() => {
        zu(s, "up");
      }),
      c = () => zu(s, "cancel");
    (s.addEventListener("keyup", o, i), s.addEventListener("blur", c, i));
  });
  (s.addEventListener("keydown", r, i),
    s.addEventListener("blur", () => s.removeEventListener("keydown", r), i));
};
function K0(t) {
  return rf(t) && !f1();
}
function D3(t, i, s = {}) {
  const [r, o, c] = h1(t, s),
    d = (m) => {
      const p = m.currentTarget;
      if (!K0(m)) return;
      kl.add(p);
      const g = i(p, m),
        v = (T, S) => {
          (window.removeEventListener("pointerup", y),
            window.removeEventListener("pointercancel", b),
            kl.has(p) && kl.delete(p),
            K0(T) && typeof g == "function" && g(T, { success: S }));
        },
        y = (T) => {
          v(
            T,
            p === window ||
              p === document ||
              s.useGlobalTarget ||
              m1(p, T.target),
          );
        },
        b = (T) => {
          v(T, !1);
        };
      (window.addEventListener("pointerup", y, o),
        window.addEventListener("pointercancel", b, o));
    };
  return (
    r.forEach((m) => {
      ((s.useGlobalTarget ? window : m).addEventListener("pointerdown", d, o),
        tf(m) &&
          (m.addEventListener("focus", (g) => R3(g, o)),
          !N3(m) && !m.hasAttribute("tabindex") && (m.tabIndex = 0)));
    }),
    c
  );
}
function p1(t) {
  return Cv(t) && "ownerSVGElement" in t;
}
function O3(t) {
  return p1(t) && t.tagName === "svg";
}
const ot = (t) => !!(t && t.getVelocity),
  P3 = [...o1, Ke, ri],
  z3 = (t) => P3.find(l1(t)),
  lf = A.createContext({
    transformPagePoint: (t) => t,
    isStatic: !1,
    reducedMotion: "never",
  });
class L3 extends A.Component {
  getSnapshotBeforeUpdate(i) {
    const s = this.props.childRef.current;
    if (s && i.isPresent && !this.props.isPresent) {
      const r = s.offsetParent,
        o = (tf(r) && r.offsetWidth) || 0,
        c = this.props.sizeRef.current;
      ((c.height = s.offsetHeight || 0),
        (c.width = s.offsetWidth || 0),
        (c.top = s.offsetTop),
        (c.left = s.offsetLeft),
        (c.right = o - c.width - c.left));
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}
function k3({ children: t, isPresent: i, anchorX: s, root: r }) {
  const o = A.useId(),
    c = A.useRef(null),
    d = A.useRef({ width: 0, height: 0, top: 0, left: 0, right: 0 }),
    { nonce: m } = A.useContext(lf);
  return (
    A.useInsertionEffect(() => {
      const { width: p, height: g, top: v, left: y, right: b } = d.current;
      if (i || !c.current || !p || !g) return;
      const T = s === "left" ? `left: ${y}` : `right: ${b}`;
      c.current.dataset.motionPopId = o;
      const S = document.createElement("style");
      m && (S.nonce = m);
      const C = r ?? document.head;
      return (
        C.appendChild(S),
        S.sheet &&
          S.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${p}px !important;
            height: ${g}px !important;
            ${T}px !important;
            top: ${v}px !important;
          }
        `),
        () => {
          (C.removeChild(S), C.contains(S) && C.removeChild(S));
        }
      );
    }, [i]),
    h.jsx(L3, {
      isPresent: i,
      childRef: c,
      sizeRef: d,
      children: A.cloneElement(t, { ref: c }),
    })
  );
}
const B3 = ({
  children: t,
  initial: i,
  isPresent: s,
  onExitComplete: r,
  custom: o,
  presenceAffectsLayout: c,
  mode: d,
  anchorX: m,
  root: p,
}) => {
  const g = Jl(V3),
    v = A.useId();
  let y = !0,
    b = A.useMemo(
      () => (
        (y = !1),
        {
          id: v,
          initial: i,
          isPresent: s,
          custom: o,
          onExitComplete: (T) => {
            g.set(T, !0);
            for (const S of g.values()) if (!S) return;
            r && r();
          },
          register: (T) => (g.set(T, !1), () => g.delete(T)),
        }
      ),
      [s, g, r],
    );
  return (
    c && y && (b = { ...b }),
    A.useMemo(() => {
      g.forEach((T, S) => g.set(S, !1));
    }, [s]),
    A.useEffect(() => {
      !s && !g.size && r && r();
    }, [s]),
    d === "popLayout" &&
      (t = h.jsx(k3, { isPresent: s, anchorX: m, root: p, children: t })),
    h.jsx(eo.Provider, { value: b, children: t })
  );
};
function V3() {
  return new Map();
}
function g1(t = !0) {
  const i = A.useContext(eo);
  if (i === null) return [!0, null];
  const { isPresent: s, onExitComplete: r, register: o } = i,
    c = A.useId();
  A.useEffect(() => {
    if (t) return o(c);
  }, [t]);
  const d = A.useCallback(() => t && r && r(c), [c, r, t]);
  return !s && r ? [!1, d] : [!0];
}
const Al = (t) => t.key || "";
function Z0(t) {
  const i = [];
  return (
    A.Children.forEach(t, (s) => {
      A.isValidElement(s) && i.push(s);
    }),
    i
  );
}
const Rn = ({
    children: t,
    custom: i,
    initial: s = !0,
    onExitComplete: r,
    presenceAffectsLayout: o = !0,
    mode: c = "sync",
    propagate: d = !1,
    anchorX: m = "left",
    root: p,
  }) => {
    const [g, v] = g1(d),
      y = A.useMemo(() => Z0(t), [t]),
      b = d && !g ? [] : y.map(Al),
      T = A.useRef(!0),
      S = A.useRef(y),
      C = Jl(() => new Map()),
      [O, M] = A.useState(y),
      [D, R] = A.useState(y);
    Bd(() => {
      ((T.current = !1), (S.current = y));
      for (let F = 0; F < D.length; F++) {
        const Z = Al(D[F]);
        b.includes(Z) ? C.delete(Z) : C.get(Z) !== !0 && C.set(Z, !1);
      }
    }, [D, b.length, b.join("-")]);
    const U = [];
    if (y !== O) {
      let F = [...y];
      for (let Z = 0; Z < D.length; Z++) {
        const H = D[Z],
          I = Al(H);
        b.includes(I) || (F.splice(Z, 0, H), U.push(H));
      }
      return (c === "wait" && U.length && (F = U), R(Z0(F)), M(y), null);
    }
    const { forceRender: z } = A.useContext(Ld);
    return h.jsx(h.Fragment, {
      children: D.map((F) => {
        const Z = Al(F),
          H = d && !g ? !1 : y === D || b.includes(Z),
          I = () => {
            if (C.has(Z)) C.set(Z, !0);
            else return;
            let Q = !0;
            (C.forEach(($) => {
              $ || (Q = !1);
            }),
              Q && (z?.(), R(S.current), d && v?.(), r && r()));
          };
        return h.jsx(
          B3,
          {
            isPresent: H,
            initial: !T.current || s ? void 0 : !1,
            custom: i,
            presenceAffectsLayout: o,
            mode: c,
            root: p,
            onExitComplete: H ? void 0 : I,
            anchorX: m,
            children: F,
          },
          Z,
        );
      }),
    });
  },
  v1 = A.createContext({ strict: !1 }),
  Q0 = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  },
  Ca = {};
for (const t in Q0) Ca[t] = { isEnabled: (i) => Q0[t].some((s) => !!i[s]) };
function _3(t) {
  for (const i in t) Ca[i] = { ...Ca[i], ...t[i] };
}
const U3 = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport",
]);
function Yl(t) {
  return (
    t.startsWith("while") ||
    (t.startsWith("drag") && t !== "draggable") ||
    t.startsWith("layout") ||
    t.startsWith("onTap") ||
    t.startsWith("onPan") ||
    t.startsWith("onLayout") ||
    U3.has(t)
  );
}
let y1 = (t) => !Yl(t);
function H3(t) {
  typeof t == "function" && (y1 = (i) => (i.startsWith("on") ? !Yl(i) : t(i)));
}
try {
  H3(require("@emotion/is-prop-valid").default);
} catch {}
function G3(t, i, s) {
  const r = {};
  for (const o in t)
    (o === "values" && typeof t.values == "object") ||
      ((y1(o) ||
        (s === !0 && Yl(o)) ||
        (!i && !Yl(o)) ||
        (t.draggable && o.startsWith("onDrag"))) &&
        (r[o] = t[o]));
  return r;
}
function q3(t) {
  if (typeof Proxy > "u") return t;
  const i = new Map(),
    s = (...r) => t(...r);
  return new Proxy(s, {
    get: (r, o) =>
      o === "create" ? t : (i.has(o) || i.set(o, t(o)), i.get(o)),
  });
}
const to = A.createContext({});
function no(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function Ws(t) {
  return typeof t == "string" || Array.isArray(t);
}
const of = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  cf = ["initial", ...of];
function io(t) {
  return no(t.animate) || cf.some((i) => Ws(t[i]));
}
function x1(t) {
  return !!(io(t) || t.variants);
}
function Y3(t, i) {
  if (io(t)) {
    const { initial: s, animate: r } = t;
    return {
      initial: s === !1 || Ws(s) ? s : void 0,
      animate: Ws(r) ? r : void 0,
    };
  }
  return t.inherit !== !1 ? i : {};
}
function I3(t) {
  const { initial: i, animate: s } = Y3(t, A.useContext(to));
  return A.useMemo(() => ({ initial: i, animate: s }), [W0(i), W0(s)]);
}
function W0(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const X3 = Symbol.for("motionComponentSymbol");
function Sa(t) {
  return (
    t &&
    typeof t == "object" &&
    Object.prototype.hasOwnProperty.call(t, "current")
  );
}
function F3(t, i, s) {
  return A.useCallback(
    (r) => {
      (r && t.onMount && t.onMount(r),
        i && (r ? i.mount(r) : i.unmount()),
        s && (typeof s == "function" ? s(r) : Sa(s) && (s.current = r)));
    },
    [i],
  );
}
const uf = (t) => t.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
  K3 = "framerAppearId",
  b1 = "data-" + uf(K3),
  w1 = A.createContext({});
function Z3(t, i, s, r, o) {
  const { visualElement: c } = A.useContext(to),
    d = A.useContext(v1),
    m = A.useContext(eo),
    p = A.useContext(lf).reducedMotion,
    g = A.useRef(null);
  ((r = r || d.renderer),
    !g.current &&
      r &&
      (g.current = r(t, {
        visualState: i,
        parent: c,
        props: s,
        presenceContext: m,
        blockInitialAnimation: m ? m.initial === !1 : !1,
        reducedMotionConfig: p,
      })));
  const v = g.current,
    y = A.useContext(w1);
  v &&
    !v.projection &&
    o &&
    (v.type === "html" || v.type === "svg") &&
    Q3(g.current, s, o, y);
  const b = A.useRef(!1);
  A.useInsertionEffect(() => {
    v && b.current && v.update(s, m);
  });
  const T = s[b1],
    S = A.useRef(
      !!T &&
        !window.MotionHandoffIsComplete?.(T) &&
        window.MotionHasOptimisedAnimation?.(T),
    );
  return (
    Bd(() => {
      v &&
        ((b.current = !0),
        (window.MotionIsMounted = !0),
        v.updateFeatures(),
        sf.render(v.render),
        S.current && v.animationState && v.animationState.animateChanges());
    }),
    A.useEffect(() => {
      v &&
        (!S.current && v.animationState && v.animationState.animateChanges(),
        S.current &&
          (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(T);
          }),
          (S.current = !1)));
    }),
    v
  );
}
function Q3(t, i, s, r) {
  const {
    layoutId: o,
    layout: c,
    drag: d,
    dragConstraints: m,
    layoutScroll: p,
    layoutRoot: g,
    layoutCrossfade: v,
  } = i;
  ((t.projection = new s(
    t.latestValues,
    i["data-framer-portal-id"] ? void 0 : S1(t.parent),
  )),
    t.projection.setOptions({
      layoutId: o,
      layout: c,
      alwaysMeasureLayout: !!d || (m && Sa(m)),
      visualElement: t,
      animationType: typeof c == "string" ? c : "both",
      initialPromotionConfig: r,
      crossfade: v,
      layoutScroll: p,
      layoutRoot: g,
    }));
}
function S1(t) {
  if (t) return t.options.allowProjection !== !1 ? t.projection : S1(t.parent);
}
function W3({
  preloadedFeatures: t,
  createVisualElement: i,
  useRender: s,
  useVisualState: r,
  Component: o,
}) {
  t && _3(t);
  function c(m, p) {
    let g;
    const v = { ...A.useContext(lf), ...m, layoutId: $3(m) },
      { isStatic: y } = v,
      b = I3(m),
      T = r(m, y);
    if (!y && kd) {
      J3();
      const S = eS(v);
      ((g = S.MeasureLayout),
        (b.visualElement = Z3(o, T, v, i, S.ProjectionNode)));
    }
    return h.jsxs(to.Provider, {
      value: b,
      children: [
        g && b.visualElement
          ? h.jsx(g, { visualElement: b.visualElement, ...v })
          : null,
        s(o, m, F3(T, b.visualElement, p), T, y, b.visualElement),
      ],
    });
  }
  c.displayName = `motion.${typeof o == "string" ? o : `create(${o.displayName ?? o.name ?? ""})`}`;
  const d = A.forwardRef(c);
  return ((d[X3] = o), d);
}
function $3({ layoutId: t }) {
  const i = A.useContext(Ld).id;
  return i && t !== void 0 ? i + "-" + t : t;
}
function J3(t, i) {
  A.useContext(v1).strict;
}
function eS(t) {
  const { drag: i, layout: s } = Ca;
  if (!i && !s) return {};
  const r = { ...i, ...s };
  return {
    MeasureLayout:
      i?.isEnabled(t) || s?.isEnabled(t) ? r.MeasureLayout : void 0,
    ProjectionNode: r.ProjectionNode,
  };
}
const $s = {};
function tS(t) {
  for (const i in t) (($s[i] = t[i]), Id(i) && ($s[i].isCSSVariable = !0));
}
function T1(t, { layout: i, layoutId: s }) {
  return (
    Pa.has(t) ||
    t.startsWith("origin") ||
    ((i || s !== void 0) && (!!$s[t] || t === "opacity"))
  );
}
const nS = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  iS = Oa.length;
function aS(t, i, s) {
  let r = "",
    o = !0;
  for (let c = 0; c < iS; c++) {
    const d = Oa[c],
      m = t[d];
    if (m === void 0) continue;
    let p = !0;
    if (
      (typeof m == "number"
        ? (p = m === (d.startsWith("scale") ? 1 : 0))
        : (p = parseFloat(m) === 0),
      !p || s)
    ) {
      const g = d1(m, af[d]);
      if (!p) {
        o = !1;
        const v = nS[d] || d;
        r += `${v}(${g}) `;
      }
      s && (i[d] = g);
    }
  }
  return ((r = r.trim()), s ? (r = s(i, o ? "" : r)) : o && (r = "none"), r);
}
function df(t, i, s) {
  const { style: r, vars: o, transformOrigin: c } = t;
  let d = !1,
    m = !1;
  for (const p in i) {
    const g = i[p];
    if (Pa.has(p)) {
      d = !0;
      continue;
    } else if (Id(p)) {
      o[p] = g;
      continue;
    } else {
      const v = d1(g, af[p]);
      p.startsWith("origin") ? ((m = !0), (c[p] = v)) : (r[p] = v);
    }
  }
  if (
    (i.transform ||
      (d || s
        ? (r.transform = aS(i, t.transform, s))
        : r.transform && (r.transform = "none")),
    m)
  ) {
    const { originX: p = "50%", originY: g = "50%", originZ: v = 0 } = c;
    r.transformOrigin = `${p} ${g} ${v}`;
  }
}
const ff = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function M1(t, i, s) {
  for (const r in i) !ot(i[r]) && !T1(r, s) && (t[r] = i[r]);
}
function sS({ transformTemplate: t }, i) {
  return A.useMemo(() => {
    const s = ff();
    return (df(s, i, t), Object.assign({}, s.vars, s.style));
  }, [i]);
}
function rS(t, i) {
  const s = t.style || {},
    r = {};
  return (M1(r, s, t), Object.assign(r, sS(t, i)), r);
}
function lS(t, i) {
  const s = {},
    r = rS(t, i);
  return (
    t.drag &&
      t.dragListener !== !1 &&
      ((s.draggable = !1),
      (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none"),
      (r.touchAction =
        t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`)),
    t.tabIndex === void 0 &&
      (t.onTap || t.onTapStart || t.whileTap) &&
      (s.tabIndex = 0),
    (s.style = r),
    s
  );
}
const oS = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  cS = { offset: "strokeDashoffset", array: "strokeDasharray" };
function uS(t, i, s = 1, r = 0, o = !0) {
  t.pathLength = 1;
  const c = o ? oS : cS;
  t[c.offset] = ue.transform(-r);
  const d = ue.transform(i),
    m = ue.transform(s);
  t[c.array] = `${d} ${m}`;
}
function E1(
  t,
  {
    attrX: i,
    attrY: s,
    attrScale: r,
    pathLength: o,
    pathSpacing: c = 1,
    pathOffset: d = 0,
    ...m
  },
  p,
  g,
  v,
) {
  if ((df(t, m, g), p)) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  ((t.attrs = t.style), (t.style = {}));
  const { attrs: y, style: b } = t;
  (y.transform && ((b.transform = y.transform), delete y.transform),
    (b.transform || y.transformOrigin) &&
      ((b.transformOrigin = y.transformOrigin ?? "50% 50%"),
      delete y.transformOrigin),
    b.transform &&
      ((b.transformBox = v?.transformBox ?? "fill-box"), delete y.transformBox),
    i !== void 0 && (y.x = i),
    s !== void 0 && (y.y = s),
    r !== void 0 && (y.scale = r),
    o !== void 0 && uS(y, o, c, d, !1));
}
const A1 = () => ({ ...ff(), attrs: {} }),
  j1 = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function dS(t, i, s, r) {
  const o = A.useMemo(() => {
    const c = A1();
    return (
      E1(c, i, j1(r), t.transformTemplate, t.style),
      { ...c.attrs, style: { ...c.style } }
    );
  }, [i]);
  if (t.style) {
    const c = {};
    (M1(c, t.style, t), (o.style = { ...c, ...o.style }));
  }
  return o;
}
const fS = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function hf(t) {
  return typeof t != "string" || t.includes("-")
    ? !1
    : !!(fS.indexOf(t) > -1 || /[A-Z]/u.test(t));
}
function hS(t = !1) {
  return (s, r, o, { latestValues: c }, d) => {
    const p = (hf(s) ? dS : lS)(r, c, d, s),
      g = G3(r, typeof s == "string", t),
      v = s !== A.Fragment ? { ...g, ...p, ref: o } : {},
      { children: y } = r,
      b = A.useMemo(() => (ot(y) ? y.get() : y), [y]);
    return A.createElement(s, { ...v, children: b });
  };
}
function $0(t) {
  const i = [{}, {}];
  return (
    t?.values.forEach((s, r) => {
      ((i[0][r] = s.get()), (i[1][r] = s.getVelocity()));
    }),
    i
  );
}
function mf(t, i, s, r) {
  if (typeof i == "function") {
    const [o, c] = $0(r);
    i = i(s !== void 0 ? s : t.custom, o, c);
  }
  if (
    (typeof i == "string" && (i = t.variants && t.variants[i]),
    typeof i == "function")
  ) {
    const [o, c] = $0(r);
    i = i(s !== void 0 ? s : t.custom, o, c);
  }
  return i;
}
function Bl(t) {
  return ot(t) ? t.get() : t;
}
function mS({ scrapeMotionValuesFromProps: t, createRenderState: i }, s, r, o) {
  return { latestValues: pS(s, r, o, t), renderState: i() };
}
const C1 = (t) => (i, s) => {
  const r = A.useContext(to),
    o = A.useContext(eo),
    c = () => mS(t, i, r, o);
  return s ? c() : Jl(c);
};
function pS(t, i, s, r) {
  const o = {},
    c = r(t, {});
  for (const b in c) o[b] = Bl(c[b]);
  let { initial: d, animate: m } = t;
  const p = io(t),
    g = x1(t);
  i &&
    g &&
    !p &&
    t.inherit !== !1 &&
    (d === void 0 && (d = i.initial), m === void 0 && (m = i.animate));
  let v = s ? s.initial === !1 : !1;
  v = v || d === !1;
  const y = v ? m : d;
  if (y && typeof y != "boolean" && !no(y)) {
    const b = Array.isArray(y) ? y : [y];
    for (let T = 0; T < b.length; T++) {
      const S = mf(t, b[T]);
      if (S) {
        const { transitionEnd: C, transition: O, ...M } = S;
        for (const D in M) {
          let R = M[D];
          if (Array.isArray(R)) {
            const U = v ? R.length - 1 : 0;
            R = R[U];
          }
          R !== null && (o[D] = R);
        }
        for (const D in C) o[D] = C[D];
      }
    }
  }
  return o;
}
function pf(t, i, s) {
  const { style: r } = t,
    o = {};
  for (const c in r)
    (ot(r[c]) ||
      (i.style && ot(i.style[c])) ||
      T1(c, t) ||
      s?.getValue(c)?.liveStyle !== void 0) &&
      (o[c] = r[c]);
  return o;
}
const gS = {
  useVisualState: C1({
    scrapeMotionValuesFromProps: pf,
    createRenderState: ff,
  }),
};
function N1(t, i, s) {
  const r = pf(t, i, s);
  for (const o in t)
    if (ot(t[o]) || ot(i[o])) {
      const c =
        Oa.indexOf(o) !== -1
          ? "attr" + o.charAt(0).toUpperCase() + o.substring(1)
          : o;
      r[c] = t[o];
    }
  return r;
}
const vS = {
  useVisualState: C1({
    scrapeMotionValuesFromProps: N1,
    createRenderState: A1,
  }),
};
function yS(t, i) {
  return function (r, { forwardMotionProps: o } = { forwardMotionProps: !1 }) {
    const d = {
      ...(hf(r) ? vS : gS),
      preloadedFeatures: t,
      useRender: hS(o),
      createVisualElement: i,
      Component: r,
    };
    return W3(d);
  };
}
function Js(t, i, s) {
  const r = t.getProps();
  return mf(r, i, s !== void 0 ? s : r.custom, t);
}
const hd = (t) => Array.isArray(t);
function xS(t, i, s) {
  t.hasValue(i) ? t.getValue(i).set(s) : t.addValue(i, ja(s));
}
function bS(t) {
  return hd(t) ? t[t.length - 1] || 0 : t;
}
function gf(t, i) {
  const s = Js(t, i);
  let { transitionEnd: r = {}, transition: o = {}, ...c } = s || {};
  c = { ...c, ...r };
  for (const d in c) {
    const m = bS(c[d]);
    xS(t, d, m);
  }
}
function wS(t) {
  return !!(ot(t) && t.add);
}
function md(t, i) {
  const s = t.getValue("willChange");
  if (wS(s)) return s.add(i);
  if (!s && Nn.WillChange) {
    const r = new Nn.WillChange("auto");
    (t.addValue("willChange", r), r.add(i));
  }
}
function R1(t) {
  return t.props[b1];
}
const SS = (t) => t !== null;
function TS(t, { repeat: i, repeatType: s = "loop" }, r) {
  const o = t.filter(SS),
    c = i && s !== "loop" && i % 2 === 1 ? 0 : o.length - 1;
  return o[c];
}
const MS = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  ES = (t) => ({
    type: "spring",
    stiffness: 550,
    damping: t === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  AS = { type: "keyframes", duration: 0.8 },
  jS = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  CS = (t, { keyframes: i }) =>
    i.length > 2
      ? AS
      : Pa.has(t)
        ? t.startsWith("scale")
          ? ES(i[1])
          : MS
        : jS;
function NS({
  when: t,
  delay: i,
  delayChildren: s,
  staggerChildren: r,
  staggerDirection: o,
  repeat: c,
  repeatType: d,
  repeatDelay: m,
  from: p,
  elapsed: g,
  ...v
}) {
  return !!Object.keys(v).length;
}
const vf =
  (t, i, s, r = {}, o, c) =>
  (d) => {
    const m = nf(r, t) || {},
      p = m.delay || r.delay || 0;
    let { elapsed: g = 0 } = r;
    g = g - en(p);
    const v = {
      keyframes: Array.isArray(s) ? s : [null, s],
      ease: "easeOut",
      velocity: i.getVelocity(),
      ...m,
      delay: -g,
      onUpdate: (b) => {
        (i.set(b), m.onUpdate && m.onUpdate(b));
      },
      onComplete: () => {
        (d(), m.onComplete && m.onComplete());
      },
      name: t,
      motionValue: i,
      element: c ? void 0 : o,
    };
    (NS(m) || Object.assign(v, CS(t, v)),
      v.duration && (v.duration = en(v.duration)),
      v.repeatDelay && (v.repeatDelay = en(v.repeatDelay)),
      v.from !== void 0 && (v.keyframes[0] = v.from));
    let y = !1;
    if (
      ((v.type === !1 || (v.duration === 0 && !v.repeatDelay)) &&
        ((v.duration = 0), v.delay === 0 && (y = !0)),
      (Nn.instantAnimations || Nn.skipAnimations) &&
        ((y = !0), (v.duration = 0), (v.delay = 0)),
      (v.allowFlatten = !m.type && !m.ease),
      y && !c && i.get() !== void 0)
    ) {
      const b = TS(v.keyframes, m);
      if (b !== void 0) {
        Le.update(() => {
          (v.onUpdate(b), v.onComplete());
        });
        return;
      }
    }
    return m.isSync ? new Jd(v) : new u3(v);
  };
function RS({ protectedKeys: t, needsAnimating: i }, s) {
  const r = t.hasOwnProperty(s) && i[s] !== !0;
  return ((i[s] = !1), r);
}
function D1(t, i, { delay: s = 0, transitionOverride: r, type: o } = {}) {
  let { transition: c = t.getDefaultTransition(), transitionEnd: d, ...m } = i;
  r && (c = r);
  const p = [],
    g = o && t.animationState && t.animationState.getState()[o];
  for (const v in m) {
    const y = t.getValue(v, t.latestValues[v] ?? null),
      b = m[v];
    if (b === void 0 || (g && RS(g, v))) continue;
    const T = { delay: s, ...nf(c || {}, v) },
      S = y.get();
    if (
      S !== void 0 &&
      !y.isAnimating &&
      !Array.isArray(b) &&
      b === S &&
      !T.velocity
    )
      continue;
    let C = !1;
    if (window.MotionHandoffAnimation) {
      const M = R1(t);
      if (M) {
        const D = window.MotionHandoffAnimation(M, v, Le);
        D !== null && ((T.startTime = D), (C = !0));
      }
    }
    (md(t, v),
      y.start(
        vf(v, y, b, t.shouldReduceMotion && r1.has(v) ? { type: !1 } : T, t, C),
      ));
    const O = y.animation;
    O && p.push(O);
  }
  return (
    d &&
      Promise.all(p).then(() => {
        Le.update(() => {
          d && gf(t, d);
        });
      }),
    p
  );
}
function pd(t, i, s = {}) {
  const r = Js(t, i, s.type === "exit" ? t.presenceContext?.custom : void 0);
  let { transition: o = t.getDefaultTransition() || {} } = r || {};
  s.transitionOverride && (o = s.transitionOverride);
  const c = r ? () => Promise.all(D1(t, r, s)) : () => Promise.resolve(),
    d =
      t.variantChildren && t.variantChildren.size
        ? (p = 0) => {
            const {
              delayChildren: g = 0,
              staggerChildren: v,
              staggerDirection: y,
            } = o;
            return DS(t, i, p, g, v, y, s);
          }
        : () => Promise.resolve(),
    { when: m } = o;
  if (m) {
    const [p, g] = m === "beforeChildren" ? [c, d] : [d, c];
    return p().then(() => g());
  } else return Promise.all([c(), d(s.delay)]);
}
function DS(t, i, s = 0, r = 0, o = 0, c = 1, d) {
  const m = [],
    p = t.variantChildren.size,
    g = (p - 1) * o,
    v = typeof r == "function",
    y = v ? (b) => r(b, p) : c === 1 ? (b = 0) => b * o : (b = 0) => g - b * o;
  return (
    Array.from(t.variantChildren)
      .sort(OS)
      .forEach((b, T) => {
        (b.notify("AnimationStart", i),
          m.push(
            pd(b, i, { ...d, delay: s + (v ? 0 : r) + y(T) }).then(() =>
              b.notify("AnimationComplete", i),
            ),
          ));
      }),
    Promise.all(m)
  );
}
function OS(t, i) {
  return t.sortNodePosition(i);
}
function O1(t, i, s = {}) {
  t.notify("AnimationStart", i);
  let r;
  if (Array.isArray(i)) {
    const o = i.map((c) => pd(t, c, s));
    r = Promise.all(o);
  } else if (typeof i == "string") r = pd(t, i, s);
  else {
    const o = typeof i == "function" ? Js(t, i, s.custom) : i;
    r = Promise.all(D1(t, o, s));
  }
  return r.then(() => {
    t.notify("AnimationComplete", i);
  });
}
function P1(t, i) {
  if (!Array.isArray(i)) return !1;
  const s = i.length;
  if (s !== t.length) return !1;
  for (let r = 0; r < s; r++) if (i[r] !== t[r]) return !1;
  return !0;
}
const PS = cf.length;
function z1(t) {
  if (!t) return;
  if (!t.isControllingVariants) {
    const s = t.parent ? z1(t.parent) || {} : {};
    return (t.props.initial !== void 0 && (s.initial = t.props.initial), s);
  }
  const i = {};
  for (let s = 0; s < PS; s++) {
    const r = cf[s],
      o = t.props[r];
    (Ws(o) || o === !1) && (i[r] = o);
  }
  return i;
}
const zS = [...of].reverse(),
  LS = of.length;
function kS(t) {
  return (i) =>
    Promise.all(i.map(({ animation: s, options: r }) => O1(t, s, r)));
}
function BS(t) {
  let i = kS(t),
    s = J0(),
    r = !0;
  const o = (p) => (g, v) => {
    const y = Js(t, v, p === "exit" ? t.presenceContext?.custom : void 0);
    if (y) {
      const { transition: b, transitionEnd: T, ...S } = y;
      g = { ...g, ...S, ...T };
    }
    return g;
  };
  function c(p) {
    i = p(t);
  }
  function d(p) {
    const { props: g } = t,
      v = z1(t.parent) || {},
      y = [],
      b = new Set();
    let T = {},
      S = 1 / 0;
    for (let O = 0; O < LS; O++) {
      const M = zS[O],
        D = s[M],
        R = g[M] !== void 0 ? g[M] : v[M],
        U = Ws(R),
        z = M === p ? D.isActive : null;
      z === !1 && (S = O);
      let F = R === v[M] && R !== g[M] && U;
      if (
        (F && r && t.manuallyAnimateOnMount && (F = !1),
        (D.protectedKeys = { ...T }),
        (!D.isActive && z === null) ||
          (!R && !D.prevProp) ||
          no(R) ||
          typeof R == "boolean")
      )
        continue;
      const Z = VS(D.prevProp, R);
      let H = Z || (M === p && D.isActive && !F && U) || (O > S && U),
        I = !1;
      const Q = Array.isArray(R) ? R : [R];
      let $ = Q.reduce(o(M), {});
      z === !1 && ($ = {});
      const { prevResolvedValues: te = {} } = D,
        he = { ...te, ...$ },
        Me = (K) => {
          ((H = !0),
            b.has(K) && ((I = !0), b.delete(K)),
            (D.needsAnimating[K] = !0));
          const W = t.getValue(K);
          W && (W.liveStyle = !1);
        };
      for (const K in he) {
        const W = $[K],
          ne = te[K];
        if (T.hasOwnProperty(K)) continue;
        let E = !1;
        (hd(W) && hd(ne) ? (E = !P1(W, ne)) : (E = W !== ne),
          E
            ? W != null
              ? Me(K)
              : b.add(K)
            : W !== void 0 && b.has(K)
              ? Me(K)
              : (D.protectedKeys[K] = !0));
      }
      ((D.prevProp = R),
        (D.prevResolvedValues = $),
        D.isActive && (T = { ...T, ...$ }),
        r && t.blockInitialAnimation && (H = !1),
        H &&
          (!(F && Z) || I) &&
          y.push(...Q.map((K) => ({ animation: K, options: { type: M } }))));
    }
    if (b.size) {
      const O = {};
      if (typeof g.initial != "boolean") {
        const M = Js(t, Array.isArray(g.initial) ? g.initial[0] : g.initial);
        M && M.transition && (O.transition = M.transition);
      }
      (b.forEach((M) => {
        const D = t.getBaseTarget(M),
          R = t.getValue(M);
        (R && (R.liveStyle = !0), (O[M] = D ?? null));
      }),
        y.push({ animation: O }));
    }
    let C = !!y.length;
    return (
      r &&
        (g.initial === !1 || g.initial === g.animate) &&
        !t.manuallyAnimateOnMount &&
        (C = !1),
      (r = !1),
      C ? i(y) : Promise.resolve()
    );
  }
  function m(p, g) {
    if (s[p].isActive === g) return Promise.resolve();
    (t.variantChildren?.forEach((y) => y.animationState?.setActive(p, g)),
      (s[p].isActive = g));
    const v = d(p);
    for (const y in s) s[y].protectedKeys = {};
    return v;
  }
  return {
    animateChanges: d,
    setActive: m,
    setAnimateFunction: c,
    getState: () => s,
    reset: () => {
      ((s = J0()), (r = !0));
    },
  };
}
function VS(t, i) {
  return typeof i == "string" ? i !== t : Array.isArray(i) ? !P1(i, t) : !1;
}
function ji(t = !1) {
  return {
    isActive: t,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function J0() {
  return {
    animate: ji(!0),
    whileInView: ji(),
    whileHover: ji(),
    whileTap: ji(),
    whileDrag: ji(),
    whileFocus: ji(),
    exit: ji(),
  };
}
class oi {
  constructor(i) {
    ((this.isMounted = !1), (this.node = i));
  }
  update() {}
}
class _S extends oi {
  constructor(i) {
    (super(i), i.animationState || (i.animationState = BS(i)));
  }
  updateAnimationControlsSubscription() {
    const { animate: i } = this.node.getProps();
    no(i) && (this.unmountControls = i.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: i } = this.node.getProps(),
      { animate: s } = this.node.prevProps || {};
    i !== s && this.updateAnimationControlsSubscription();
  }
  unmount() {
    (this.node.animationState.reset(), this.unmountControls?.());
  }
}
let US = 0;
class HS extends oi {
  constructor() {
    (super(...arguments), (this.id = US++));
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: i, onExitComplete: s } = this.node.presenceContext,
      { isPresent: r } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || i === r) return;
    const o = this.node.animationState.setActive("exit", !i);
    s &&
      !i &&
      o.then(() => {
        s(this.id);
      });
  }
  mount() {
    const { register: i, onExitComplete: s } = this.node.presenceContext || {};
    (s && s(this.id), i && (this.unmount = i(this.id)));
  }
  unmount() {}
}
const GS = { animation: { Feature: _S }, exit: { Feature: HS } };
function er(t, i, s, r = { passive: !0 }) {
  return (t.addEventListener(i, s, r), () => t.removeEventListener(i, s));
}
function lr(t) {
  return { point: { x: t.pageX, y: t.pageY } };
}
const qS = (t) => (i) => rf(i) && t(i, lr(i));
function qs(t, i, s, r) {
  return er(t, i, qS(s), r);
}
function L1({ top: t, left: i, right: s, bottom: r }) {
  return { x: { min: i, max: s }, y: { min: t, max: r } };
}
function YS({ x: t, y: i }) {
  return { top: i.min, right: t.max, bottom: i.max, left: t.min };
}
function IS(t, i) {
  if (!i) return t;
  const s = i({ x: t.left, y: t.top }),
    r = i({ x: t.right, y: t.bottom });
  return { top: s.y, left: s.x, bottom: r.y, right: r.x };
}
const k1 = 1e-4,
  XS = 1 - k1,
  FS = 1 + k1,
  B1 = 0.01,
  KS = 0 - B1,
  ZS = 0 + B1;
function ut(t) {
  return t.max - t.min;
}
function QS(t, i, s) {
  return Math.abs(t - i) <= s;
}
function eg(t, i, s, r = 0.5) {
  ((t.origin = r),
    (t.originPoint = Be(i.min, i.max, t.origin)),
    (t.scale = ut(s) / ut(i)),
    (t.translate = Be(s.min, s.max, t.origin) - t.originPoint),
    ((t.scale >= XS && t.scale <= FS) || isNaN(t.scale)) && (t.scale = 1),
    ((t.translate >= KS && t.translate <= ZS) || isNaN(t.translate)) &&
      (t.translate = 0));
}
function Ys(t, i, s, r) {
  (eg(t.x, i.x, s.x, r ? r.originX : void 0),
    eg(t.y, i.y, s.y, r ? r.originY : void 0));
}
function tg(t, i, s) {
  ((t.min = s.min + i.min), (t.max = t.min + ut(i)));
}
function WS(t, i, s) {
  (tg(t.x, i.x, s.x), tg(t.y, i.y, s.y));
}
function ng(t, i, s) {
  ((t.min = i.min - s.min), (t.max = t.min + ut(i)));
}
function Is(t, i, s) {
  (ng(t.x, i.x, s.x), ng(t.y, i.y, s.y));
}
const ig = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  Ta = () => ({ x: ig(), y: ig() }),
  ag = () => ({ min: 0, max: 0 }),
  Ye = () => ({ x: ag(), y: ag() });
function Ut(t) {
  return [t("x"), t("y")];
}
function Lu(t) {
  return t === void 0 || t === 1;
}
function gd({ scale: t, scaleX: i, scaleY: s }) {
  return !Lu(t) || !Lu(i) || !Lu(s);
}
function Ri(t) {
  return (
    gd(t) ||
    V1(t) ||
    t.z ||
    t.rotate ||
    t.rotateX ||
    t.rotateY ||
    t.skewX ||
    t.skewY
  );
}
function V1(t) {
  return sg(t.x) || sg(t.y);
}
function sg(t) {
  return t && t !== "0%";
}
function Il(t, i, s) {
  const r = t - s,
    o = i * r;
  return s + o;
}
function rg(t, i, s, r, o) {
  return (o !== void 0 && (t = Il(t, o, r)), Il(t, s, r) + i);
}
function vd(t, i = 0, s = 1, r, o) {
  ((t.min = rg(t.min, i, s, r, o)), (t.max = rg(t.max, i, s, r, o)));
}
function _1(t, { x: i, y: s }) {
  (vd(t.x, i.translate, i.scale, i.originPoint),
    vd(t.y, s.translate, s.scale, s.originPoint));
}
const lg = 0.999999999999,
  og = 1.0000000000001;
function $S(t, i, s, r = !1) {
  const o = s.length;
  if (!o) return;
  i.x = i.y = 1;
  let c, d;
  for (let m = 0; m < o; m++) {
    ((c = s[m]), (d = c.projectionDelta));
    const { visualElement: p } = c.options;
    (p && p.props.style && p.props.style.display === "contents") ||
      (r &&
        c.options.layoutScroll &&
        c.scroll &&
        c !== c.root &&
        Ea(t, { x: -c.scroll.offset.x, y: -c.scroll.offset.y }),
      d && ((i.x *= d.x.scale), (i.y *= d.y.scale), _1(t, d)),
      r && Ri(c.latestValues) && Ea(t, c.latestValues));
  }
  (i.x < og && i.x > lg && (i.x = 1), i.y < og && i.y > lg && (i.y = 1));
}
function Ma(t, i) {
  ((t.min = t.min + i), (t.max = t.max + i));
}
function cg(t, i, s, r, o = 0.5) {
  const c = Be(t.min, t.max, o);
  vd(t, i, s, c, r);
}
function Ea(t, i) {
  (cg(t.x, i.x, i.scaleX, i.scale, i.originX),
    cg(t.y, i.y, i.scaleY, i.scale, i.originY));
}
function U1(t, i) {
  return L1(IS(t.getBoundingClientRect(), i));
}
function JS(t, i, s) {
  const r = U1(t, s),
    { scroll: o } = i;
  return (o && (Ma(r.x, o.offset.x), Ma(r.y, o.offset.y)), r);
}
const H1 = ({ current: t }) => (t ? t.ownerDocument.defaultView : null),
  ug = (t, i) => Math.abs(t - i);
function e8(t, i) {
  const s = ug(t.x, i.x),
    r = ug(t.y, i.y);
  return Math.sqrt(s ** 2 + r ** 2);
}
class G1 {
  constructor(
    i,
    s,
    {
      transformPagePoint: r,
      contextWindow: o = window,
      dragSnapToOrigin: c = !1,
      distanceThreshold: d = 3,
    } = {},
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const b = Bu(this.lastMoveEventInfo, this.history),
          T = this.startEvent !== null,
          S = e8(b.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
        if (!T && !S) return;
        const { point: C } = b,
          { timestamp: O } = at;
        this.history.push({ ...C, timestamp: O });
        const { onStart: M, onMove: D } = this.handlers;
        (T ||
          (M && M(this.lastMoveEvent, b),
          (this.startEvent = this.lastMoveEvent)),
          D && D(this.lastMoveEvent, b));
      }),
      (this.handlePointerMove = (b, T) => {
        ((this.lastMoveEvent = b),
          (this.lastMoveEventInfo = ku(T, this.transformPagePoint)),
          Le.update(this.updatePoint, !0));
      }),
      (this.handlePointerUp = (b, T) => {
        this.end();
        const { onEnd: S, onSessionEnd: C, resumeAnimation: O } = this.handlers;
        if (
          (this.dragSnapToOrigin && O && O(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const M = Bu(
          b.type === "pointercancel"
            ? this.lastMoveEventInfo
            : ku(T, this.transformPagePoint),
          this.history,
        );
        (this.startEvent && S && S(b, M), C && C(b, M));
      }),
      !rf(i))
    )
      return;
    ((this.dragSnapToOrigin = c),
      (this.handlers = s),
      (this.transformPagePoint = r),
      (this.distanceThreshold = d),
      (this.contextWindow = o || window));
    const m = lr(i),
      p = ku(m, this.transformPagePoint),
      { point: g } = p,
      { timestamp: v } = at;
    this.history = [{ ...g, timestamp: v }];
    const { onSessionStart: y } = s;
    (y && y(i, Bu(p, this.history)),
      (this.removeListeners = ar(
        qs(this.contextWindow, "pointermove", this.handlePointerMove),
        qs(this.contextWindow, "pointerup", this.handlePointerUp),
        qs(this.contextWindow, "pointercancel", this.handlePointerUp),
      )));
  }
  updateHandlers(i) {
    this.handlers = i;
  }
  end() {
    (this.removeListeners && this.removeListeners(), si(this.updatePoint));
  }
}
function ku(t, i) {
  return i ? { point: i(t.point) } : t;
}
function dg(t, i) {
  return { x: t.x - i.x, y: t.y - i.y };
}
function Bu({ point: t }, i) {
  return {
    point: t,
    delta: dg(t, q1(i)),
    offset: dg(t, t8(i)),
    velocity: n8(i, 0.1),
  };
}
function t8(t) {
  return t[0];
}
function q1(t) {
  return t[t.length - 1];
}
function n8(t, i) {
  if (t.length < 2) return { x: 0, y: 0 };
  let s = t.length - 1,
    r = null;
  const o = q1(t);
  for (; s >= 0 && ((r = t[s]), !(o.timestamp - r.timestamp > en(i))); ) s--;
  if (!r) return { x: 0, y: 0 };
  const c = tn(o.timestamp - r.timestamp);
  if (c === 0) return { x: 0, y: 0 };
  const d = { x: (o.x - r.x) / c, y: (o.y - r.y) / c };
  return (d.x === 1 / 0 && (d.x = 0), d.y === 1 / 0 && (d.y = 0), d);
}
function i8(t, { min: i, max: s }, r) {
  return (
    i !== void 0 && t < i
      ? (t = r ? Be(i, t, r.min) : Math.max(t, i))
      : s !== void 0 && t > s && (t = r ? Be(s, t, r.max) : Math.min(t, s)),
    t
  );
}
function fg(t, i, s) {
  return {
    min: i !== void 0 ? t.min + i : void 0,
    max: s !== void 0 ? t.max + s - (t.max - t.min) : void 0,
  };
}
function a8(t, { top: i, left: s, bottom: r, right: o }) {
  return { x: fg(t.x, s, o), y: fg(t.y, i, r) };
}
function hg(t, i) {
  let s = i.min - t.min,
    r = i.max - t.max;
  return (
    i.max - i.min < t.max - t.min && ([s, r] = [r, s]),
    { min: s, max: r }
  );
}
function s8(t, i) {
  return { x: hg(t.x, i.x), y: hg(t.y, i.y) };
}
function r8(t, i) {
  let s = 0.5;
  const r = ut(t),
    o = ut(i);
  return (
    o > r
      ? (s = Ks(i.min, i.max - r, t.min))
      : r > o && (s = Ks(t.min, t.max - o, i.min)),
    Cn(0, 1, s)
  );
}
function l8(t, i) {
  const s = {};
  return (
    i.min !== void 0 && (s.min = i.min - t.min),
    i.max !== void 0 && (s.max = i.max - t.min),
    s
  );
}
const yd = 0.35;
function o8(t = yd) {
  return (
    t === !1 ? (t = 0) : t === !0 && (t = yd),
    { x: mg(t, "left", "right"), y: mg(t, "top", "bottom") }
  );
}
function mg(t, i, s) {
  return { min: pg(t, i), max: pg(t, s) };
}
function pg(t, i) {
  return typeof t == "number" ? t : t[i] || 0;
}
const c8 = new WeakMap();
class u8 {
  constructor(i) {
    ((this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = Ye()),
      (this.latestPointerEvent = null),
      (this.latestPanInfo = null),
      (this.visualElement = i));
  }
  start(i, { snapToCursor: s = !1, distanceThreshold: r } = {}) {
    const { presenceContext: o } = this.visualElement;
    if (o && o.isPresent === !1) return;
    const c = (y) => {
        const { dragSnapToOrigin: b } = this.getProps();
        (b ? this.pauseAnimation() : this.stopAnimation(),
          s && this.snapToCursor(lr(y).point));
      },
      d = (y, b) => {
        const { drag: T, dragPropagation: S, onDragStart: C } = this.getProps();
        if (
          T &&
          !S &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = A3(T)),
          !this.openDragLock)
        )
          return;
        ((this.latestPointerEvent = y),
          (this.latestPanInfo = b),
          (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          Ut((M) => {
            let D = this.getAxisMotionValue(M).get() || 0;
            if (nn.test(D)) {
              const { projection: R } = this.visualElement;
              if (R && R.layout) {
                const U = R.layout.layoutBox[M];
                U && (D = ut(U) * (parseFloat(D) / 100));
              }
            }
            this.originPoint[M] = D;
          }),
          C && Le.postRender(() => C(y, b)),
          md(this.visualElement, "transform"));
        const { animationState: O } = this.visualElement;
        O && O.setActive("whileDrag", !0);
      },
      m = (y, b) => {
        ((this.latestPointerEvent = y), (this.latestPanInfo = b));
        const {
          dragPropagation: T,
          dragDirectionLock: S,
          onDirectionLock: C,
          onDrag: O,
        } = this.getProps();
        if (!T && !this.openDragLock) return;
        const { offset: M } = b;
        if (S && this.currentDirection === null) {
          ((this.currentDirection = d8(M)),
            this.currentDirection !== null && C && C(this.currentDirection));
          return;
        }
        (this.updateAxis("x", b.point, M),
          this.updateAxis("y", b.point, M),
          this.visualElement.render(),
          O && O(y, b));
      },
      p = (y, b) => {
        ((this.latestPointerEvent = y),
          (this.latestPanInfo = b),
          this.stop(y, b),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null));
      },
      g = () =>
        Ut(
          (y) =>
            this.getAnimationState(y) === "paused" &&
            this.getAxisMotionValue(y).animation?.play(),
        ),
      { dragSnapToOrigin: v } = this.getProps();
    this.panSession = new G1(
      i,
      {
        onSessionStart: c,
        onStart: d,
        onMove: m,
        onSessionEnd: p,
        resumeAnimation: g,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: v,
        distanceThreshold: r,
        contextWindow: H1(this.visualElement),
      },
    );
  }
  stop(i, s) {
    const r = i || this.latestPointerEvent,
      o = s || this.latestPanInfo,
      c = this.isDragging;
    if ((this.cancel(), !c || !o || !r)) return;
    const { velocity: d } = o;
    this.startAnimation(d);
    const { onDragEnd: m } = this.getProps();
    m && Le.postRender(() => m(r, o));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: i, animationState: s } = this.visualElement;
    (i && (i.isAnimationBlocked = !1),
      this.panSession && this.panSession.end(),
      (this.panSession = void 0));
    const { dragPropagation: r } = this.getProps();
    (!r &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      s && s.setActive("whileDrag", !1));
  }
  updateAxis(i, s, r) {
    const { drag: o } = this.getProps();
    if (!r || !jl(i, o, this.currentDirection)) return;
    const c = this.getAxisMotionValue(i);
    let d = this.originPoint[i] + r[i];
    (this.constraints &&
      this.constraints[i] &&
      (d = i8(d, this.constraints[i], this.elastic[i])),
      c.set(d));
  }
  resolveConstraints() {
    const { dragConstraints: i, dragElastic: s } = this.getProps(),
      r =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : this.visualElement.projection?.layout,
      o = this.constraints;
    (i && Sa(i)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : i && r
        ? (this.constraints = a8(r.layoutBox, i))
        : (this.constraints = !1),
      (this.elastic = o8(s)),
      o !== this.constraints &&
        r &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        Ut((c) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(c) &&
            (this.constraints[c] = l8(r.layoutBox[c], this.constraints[c]));
        }));
  }
  resolveRefConstraints() {
    const { dragConstraints: i, onMeasureDragConstraints: s } = this.getProps();
    if (!i || !Sa(i)) return !1;
    const r = i.current,
      { projection: o } = this.visualElement;
    if (!o || !o.layout) return !1;
    const c = JS(r, o.root, this.visualElement.getTransformPagePoint());
    let d = s8(o.layout.layoutBox, c);
    if (s) {
      const m = s(YS(d));
      ((this.hasMutatedConstraints = !!m), m && (d = L1(m)));
    }
    return d;
  }
  startAnimation(i) {
    const {
        drag: s,
        dragMomentum: r,
        dragElastic: o,
        dragTransition: c,
        dragSnapToOrigin: d,
        onDragTransitionEnd: m,
      } = this.getProps(),
      p = this.constraints || {},
      g = Ut((v) => {
        if (!jl(v, s, this.currentDirection)) return;
        let y = (p && p[v]) || {};
        d && (y = { min: 0, max: 0 });
        const b = o ? 200 : 1e6,
          T = o ? 40 : 1e7,
          S = {
            type: "inertia",
            velocity: r ? i[v] : 0,
            bounceStiffness: b,
            bounceDamping: T,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...c,
            ...y,
          };
        return this.startAxisValueAnimation(v, S);
      });
    return Promise.all(g).then(m);
  }
  startAxisValueAnimation(i, s) {
    const r = this.getAxisMotionValue(i);
    return (
      md(this.visualElement, i),
      r.start(vf(i, r, 0, s, this.visualElement, !1))
    );
  }
  stopAnimation() {
    Ut((i) => this.getAxisMotionValue(i).stop());
  }
  pauseAnimation() {
    Ut((i) => this.getAxisMotionValue(i).animation?.pause());
  }
  getAnimationState(i) {
    return this.getAxisMotionValue(i).animation?.state;
  }
  getAxisMotionValue(i) {
    const s = `_drag${i.toUpperCase()}`,
      r = this.visualElement.getProps(),
      o = r[s];
    return (
      o ||
      this.visualElement.getValue(i, (r.initial ? r.initial[i] : void 0) || 0)
    );
  }
  snapToCursor(i) {
    Ut((s) => {
      const { drag: r } = this.getProps();
      if (!jl(s, r, this.currentDirection)) return;
      const { projection: o } = this.visualElement,
        c = this.getAxisMotionValue(s);
      if (o && o.layout) {
        const { min: d, max: m } = o.layout.layoutBox[s];
        c.set(i[s] - Be(d, m, 0.5));
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: i, dragConstraints: s } = this.getProps(),
      { projection: r } = this.visualElement;
    if (!Sa(s) || !r || !this.constraints) return;
    this.stopAnimation();
    const o = { x: 0, y: 0 };
    Ut((d) => {
      const m = this.getAxisMotionValue(d);
      if (m && this.constraints !== !1) {
        const p = m.get();
        o[d] = r8({ min: p, max: p }, this.constraints[d]);
      }
    });
    const { transformTemplate: c } = this.visualElement.getProps();
    ((this.visualElement.current.style.transform = c ? c({}, "") : "none"),
      r.root && r.root.updateScroll(),
      r.updateLayout(),
      this.resolveConstraints(),
      Ut((d) => {
        if (!jl(d, i, null)) return;
        const m = this.getAxisMotionValue(d),
          { min: p, max: g } = this.constraints[d];
        m.set(Be(p, g, o[d]));
      }));
  }
  addListeners() {
    if (!this.visualElement.current) return;
    c8.set(this.visualElement, this);
    const i = this.visualElement.current,
      s = qs(i, "pointerdown", (p) => {
        const { drag: g, dragListener: v = !0 } = this.getProps();
        g && v && this.start(p);
      }),
      r = () => {
        const { dragConstraints: p } = this.getProps();
        Sa(p) && p.current && (this.constraints = this.resolveRefConstraints());
      },
      { projection: o } = this.visualElement,
      c = o.addEventListener("measure", r);
    (o && !o.layout && (o.root && o.root.updateScroll(), o.updateLayout()),
      Le.read(r));
    const d = er(window, "resize", () => this.scalePositionWithinConstraints()),
      m = o.addEventListener(
        "didUpdate",
        ({ delta: p, hasLayoutChanged: g }) => {
          this.isDragging &&
            g &&
            (Ut((v) => {
              const y = this.getAxisMotionValue(v);
              y &&
                ((this.originPoint[v] += p[v].translate),
                y.set(y.get() + p[v].translate));
            }),
            this.visualElement.render());
        },
      );
    return () => {
      (d(), s(), c(), m && m());
    };
  }
  getProps() {
    const i = this.visualElement.getProps(),
      {
        drag: s = !1,
        dragDirectionLock: r = !1,
        dragPropagation: o = !1,
        dragConstraints: c = !1,
        dragElastic: d = yd,
        dragMomentum: m = !0,
      } = i;
    return {
      ...i,
      drag: s,
      dragDirectionLock: r,
      dragPropagation: o,
      dragConstraints: c,
      dragElastic: d,
      dragMomentum: m,
    };
  }
}
function jl(t, i, s) {
  return (i === !0 || i === t) && (s === null || s === t);
}
function d8(t, i = 10) {
  let s = null;
  return (Math.abs(t.y) > i ? (s = "y") : Math.abs(t.x) > i && (s = "x"), s);
}
class f8 extends oi {
  constructor(i) {
    (super(i),
      (this.removeGroupControls = Ht),
      (this.removeListeners = Ht),
      (this.controls = new u8(i)));
  }
  mount() {
    const { dragControls: i } = this.node.getProps();
    (i && (this.removeGroupControls = i.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || Ht));
  }
  unmount() {
    (this.removeGroupControls(), this.removeListeners());
  }
}
const gg = (t) => (i, s) => {
  t && Le.postRender(() => t(i, s));
};
class h8 extends oi {
  constructor() {
    (super(...arguments), (this.removePointerDownListener = Ht));
  }
  onPointerDown(i) {
    this.session = new G1(i, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: H1(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: i,
      onPanStart: s,
      onPan: r,
      onPanEnd: o,
    } = this.node.getProps();
    return {
      onSessionStart: gg(i),
      onStart: gg(s),
      onMove: r,
      onEnd: (c, d) => {
        (delete this.session, o && Le.postRender(() => o(c, d)));
      },
    };
  }
  mount() {
    this.removePointerDownListener = qs(this.node.current, "pointerdown", (i) =>
      this.onPointerDown(i),
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    (this.removePointerDownListener(), this.session && this.session.end());
  }
}
const Vl = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
function vg(t, i) {
  return i.max === i.min ? 0 : (t / (i.max - i.min)) * 100;
}
const Ls = {
    correct: (t, i) => {
      if (!i.target) return t;
      if (typeof t == "string")
        if (ue.test(t)) t = parseFloat(t);
        else return t;
      const s = vg(t, i.target.x),
        r = vg(t, i.target.y);
      return `${s}% ${r}%`;
    },
  },
  m8 = {
    correct: (t, { treeScale: i, projectionDelta: s }) => {
      const r = t,
        o = ri.parse(t);
      if (o.length > 5) return r;
      const c = ri.createTransformer(t),
        d = typeof o[0] != "number" ? 1 : 0,
        m = s.x.scale * i.x,
        p = s.y.scale * i.y;
      ((o[0 + d] /= m), (o[1 + d] /= p));
      const g = Be(m, p, 0.5);
      return (
        typeof o[2 + d] == "number" && (o[2 + d] /= g),
        typeof o[3 + d] == "number" && (o[3 + d] /= g),
        c(o)
      );
    },
  };
let yg = !1;
class p8 extends A.Component {
  componentDidMount() {
    const {
        visualElement: i,
        layoutGroup: s,
        switchLayoutGroup: r,
        layoutId: o,
      } = this.props,
      { projection: c } = i;
    (tS(g8),
      c &&
        (s.group && s.group.add(c),
        r && r.register && o && r.register(c),
        yg && c.root.didUpdate(),
        c.addEventListener("animationComplete", () => {
          this.safeToRemove();
        }),
        c.setOptions({
          ...c.options,
          onExitComplete: () => this.safeToRemove(),
        })),
      (Vl.hasEverUpdated = !0));
  }
  getSnapshotBeforeUpdate(i) {
    const {
        layoutDependency: s,
        visualElement: r,
        drag: o,
        isPresent: c,
      } = this.props,
      { projection: d } = r;
    return (
      d &&
        ((d.isPresent = c),
        (yg = !0),
        o || i.layoutDependency !== s || s === void 0 || i.isPresent !== c
          ? d.willUpdate()
          : this.safeToRemove(),
        i.isPresent !== c &&
          (c
            ? d.promote()
            : d.relegate() ||
              Le.postRender(() => {
                const m = d.getStack();
                (!m || !m.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: i } = this.props.visualElement;
    i &&
      (i.root.didUpdate(),
      sf.postRender(() => {
        !i.currentAnimation && i.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: i,
        layoutGroup: s,
        switchLayoutGroup: r,
      } = this.props,
      { projection: o } = i;
    o &&
      (o.scheduleCheckAfterUnmount(),
      s && s.group && s.group.remove(o),
      r && r.deregister && r.deregister(o));
  }
  safeToRemove() {
    const { safeToRemove: i } = this.props;
    i && i();
  }
  render() {
    return null;
  }
}
function Y1(t) {
  const [i, s] = g1(),
    r = A.useContext(Ld);
  return h.jsx(p8, {
    ...t,
    layoutGroup: r,
    switchLayoutGroup: A.useContext(w1),
    isPresent: i,
    safeToRemove: s,
  });
}
const g8 = {
  borderRadius: {
    ...Ls,
    applyTo: [
      "borderTopLeftRadius",
      "borderTopRightRadius",
      "borderBottomLeftRadius",
      "borderBottomRightRadius",
    ],
  },
  borderTopLeftRadius: Ls,
  borderTopRightRadius: Ls,
  borderBottomLeftRadius: Ls,
  borderBottomRightRadius: Ls,
  boxShadow: m8,
};
function v8(t, i, s) {
  const r = ot(t) ? t : ja(t);
  return (r.start(vf("", r, i, s)), r.animation);
}
const y8 = (t, i) => t.depth - i.depth;
class x8 {
  constructor() {
    ((this.children = []), (this.isDirty = !1));
  }
  add(i) {
    (Vd(this.children, i), (this.isDirty = !0));
  }
  remove(i) {
    (_d(this.children, i), (this.isDirty = !0));
  }
  forEach(i) {
    (this.isDirty && this.children.sort(y8),
      (this.isDirty = !1),
      this.children.forEach(i));
  }
}
function b8(t, i) {
  const s = vt.now(),
    r = ({ timestamp: o }) => {
      const c = o - s;
      c >= i && (si(r), t(c - i));
    };
  return (Le.setup(r, !0), () => si(r));
}
const I1 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
  w8 = I1.length,
  xg = (t) => (typeof t == "string" ? parseFloat(t) : t),
  bg = (t) => typeof t == "number" || ue.test(t);
function S8(t, i, s, r, o, c) {
  o
    ? ((t.opacity = Be(0, s.opacity ?? 1, T8(r))),
      (t.opacityExit = Be(i.opacity ?? 1, 0, M8(r))))
    : c && (t.opacity = Be(i.opacity ?? 1, s.opacity ?? 1, r));
  for (let d = 0; d < w8; d++) {
    const m = `border${I1[d]}Radius`;
    let p = wg(i, m),
      g = wg(s, m);
    if (p === void 0 && g === void 0) continue;
    (p || (p = 0),
      g || (g = 0),
      p === 0 || g === 0 || bg(p) === bg(g)
        ? ((t[m] = Math.max(Be(xg(p), xg(g), r), 0)),
          (nn.test(g) || nn.test(p)) && (t[m] += "%"))
        : (t[m] = g));
  }
  (i.rotate || s.rotate) && (t.rotate = Be(i.rotate || 0, s.rotate || 0, r));
}
function wg(t, i) {
  return t[i] !== void 0 ? t[i] : t.borderRadius;
}
const T8 = X1(0, 0.5, Bv),
  M8 = X1(0.5, 0.95, Ht);
function X1(t, i, s) {
  return (r) => (r < t ? 0 : r > i ? 1 : s(Ks(t, i, r)));
}
function Sg(t, i) {
  ((t.min = i.min), (t.max = i.max));
}
function Vt(t, i) {
  (Sg(t.x, i.x), Sg(t.y, i.y));
}
function Tg(t, i) {
  ((t.translate = i.translate),
    (t.scale = i.scale),
    (t.originPoint = i.originPoint),
    (t.origin = i.origin));
}
function Mg(t, i, s, r, o) {
  return (
    (t -= i),
    (t = Il(t, 1 / s, r)),
    o !== void 0 && (t = Il(t, 1 / o, r)),
    t
  );
}
function E8(t, i = 0, s = 1, r = 0.5, o, c = t, d = t) {
  if (
    (nn.test(i) &&
      ((i = parseFloat(i)), (i = Be(d.min, d.max, i / 100) - d.min)),
    typeof i != "number")
  )
    return;
  let m = Be(c.min, c.max, r);
  (t === c && (m -= i),
    (t.min = Mg(t.min, i, s, m, o)),
    (t.max = Mg(t.max, i, s, m, o)));
}
function Eg(t, i, [s, r, o], c, d) {
  E8(t, i[s], i[r], i[o], i.scale, c, d);
}
const A8 = ["x", "scaleX", "originX"],
  j8 = ["y", "scaleY", "originY"];
function Ag(t, i, s, r) {
  (Eg(t.x, i, A8, s ? s.x : void 0, r ? r.x : void 0),
    Eg(t.y, i, j8, s ? s.y : void 0, r ? r.y : void 0));
}
function jg(t) {
  return t.translate === 0 && t.scale === 1;
}
function F1(t) {
  return jg(t.x) && jg(t.y);
}
function Cg(t, i) {
  return t.min === i.min && t.max === i.max;
}
function C8(t, i) {
  return Cg(t.x, i.x) && Cg(t.y, i.y);
}
function Ng(t, i) {
  return (
    Math.round(t.min) === Math.round(i.min) &&
    Math.round(t.max) === Math.round(i.max)
  );
}
function K1(t, i) {
  return Ng(t.x, i.x) && Ng(t.y, i.y);
}
function Rg(t) {
  return ut(t.x) / ut(t.y);
}
function Dg(t, i) {
  return (
    t.translate === i.translate &&
    t.scale === i.scale &&
    t.originPoint === i.originPoint
  );
}
class N8 {
  constructor() {
    this.members = [];
  }
  add(i) {
    (Vd(this.members, i), i.scheduleRender());
  }
  remove(i) {
    if (
      (_d(this.members, i),
      i === this.prevLead && (this.prevLead = void 0),
      i === this.lead)
    ) {
      const s = this.members[this.members.length - 1];
      s && this.promote(s);
    }
  }
  relegate(i) {
    const s = this.members.findIndex((o) => i === o);
    if (s === 0) return !1;
    let r;
    for (let o = s; o >= 0; o--) {
      const c = this.members[o];
      if (c.isPresent !== !1) {
        r = c;
        break;
      }
    }
    return r ? (this.promote(r), !0) : !1;
  }
  promote(i, s) {
    const r = this.lead;
    if (i !== r && ((this.prevLead = r), (this.lead = i), i.show(), r)) {
      (r.instance && r.scheduleRender(),
        i.scheduleRender(),
        (i.resumeFrom = r),
        s && (i.resumeFrom.preserveOpacity = !0),
        r.snapshot &&
          ((i.snapshot = r.snapshot),
          (i.snapshot.latestValues = r.animationValues || r.latestValues)),
        i.root && i.root.isUpdating && (i.isLayoutDirty = !0));
      const { crossfade: o } = i.options;
      o === !1 && r.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((i) => {
      const { options: s, resumingFrom: r } = i;
      (s.onExitComplete && s.onExitComplete(),
        r && r.options.onExitComplete && r.options.onExitComplete());
    });
  }
  scheduleRender() {
    this.members.forEach((i) => {
      i.instance && i.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
function R8(t, i, s) {
  let r = "";
  const o = t.x.translate / i.x,
    c = t.y.translate / i.y,
    d = s?.z || 0;
  if (
    ((o || c || d) && (r = `translate3d(${o}px, ${c}px, ${d}px) `),
    (i.x !== 1 || i.y !== 1) && (r += `scale(${1 / i.x}, ${1 / i.y}) `),
    s)
  ) {
    const {
      transformPerspective: g,
      rotate: v,
      rotateX: y,
      rotateY: b,
      skewX: T,
      skewY: S,
    } = s;
    (g && (r = `perspective(${g}px) ${r}`),
      v && (r += `rotate(${v}deg) `),
      y && (r += `rotateX(${y}deg) `),
      b && (r += `rotateY(${b}deg) `),
      T && (r += `skewX(${T}deg) `),
      S && (r += `skewY(${S}deg) `));
  }
  const m = t.x.scale * i.x,
    p = t.y.scale * i.y;
  return ((m !== 1 || p !== 1) && (r += `scale(${m}, ${p})`), r || "none");
}
const Vu = ["", "X", "Y", "Z"],
  D8 = 1e3;
let O8 = 0;
function _u(t, i, s, r) {
  const { latestValues: o } = i;
  o[t] && ((s[t] = o[t]), i.setStaticValue(t, 0), r && (r[t] = 0));
}
function Z1(t) {
  if (((t.hasCheckedOptimisedAppear = !0), t.root === t)) return;
  const { visualElement: i } = t.options;
  if (!i) return;
  const s = R1(i);
  if (window.MotionHasOptimisedAnimation(s, "transform")) {
    const { layout: o, layoutId: c } = t.options;
    window.MotionCancelOptimisedAnimation(s, "transform", Le, !(o || c));
  }
  const { parent: r } = t;
  r && !r.hasCheckedOptimisedAppear && Z1(r);
}
function Q1({
  attachResizeListener: t,
  defaultParent: i,
  measureScroll: s,
  checkIsScrollRoot: r,
  resetTransform: o,
}) {
  return class {
    constructor(d = {}, m = i?.()) {
      ((this.id = O8++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            this.nodes.forEach(L8),
            this.nodes.forEach(_8),
            this.nodes.forEach(U8),
            this.nodes.forEach(k8));
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = d),
        (this.root = m ? m.root || m : this),
        (this.path = m ? [...m.path, m] : []),
        (this.parent = m),
        (this.depth = m ? m.depth + 1 : 0));
      for (let p = 0; p < this.path.length; p++)
        this.path[p].shouldResetTransform = !0;
      this.root === this && (this.nodes = new x8());
    }
    addEventListener(d, m) {
      return (
        this.eventHandlers.has(d) || this.eventHandlers.set(d, new Gd()),
        this.eventHandlers.get(d).add(m)
      );
    }
    notifyListeners(d, ...m) {
      const p = this.eventHandlers.get(d);
      p && p.notify(...m);
    }
    hasListeners(d) {
      return this.eventHandlers.has(d);
    }
    mount(d) {
      if (this.instance) return;
      ((this.isSVG = p1(d) && !O3(d)), (this.instance = d));
      const { layoutId: m, layout: p, visualElement: g } = this.options;
      if (
        (g && !g.current && g.mount(d),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (p || m) && (this.isLayoutDirty = !0),
        t)
      ) {
        let v,
          y = 0;
        const b = () => (this.root.updateBlockedByResize = !1);
        (Le.read(() => {
          y = window.innerWidth;
        }),
          t(d, () => {
            const T = window.innerWidth;
            T !== y &&
              ((y = T),
              (this.root.updateBlockedByResize = !0),
              v && v(),
              (v = b8(b, 250)),
              Vl.hasAnimatedSinceResize &&
                ((Vl.hasAnimatedSinceResize = !1), this.nodes.forEach(zg)));
          }));
      }
      (m && this.root.registerSharedNode(m, this),
        this.options.animate !== !1 &&
          g &&
          (m || p) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: v,
              hasLayoutChanged: y,
              hasRelativeLayoutChanged: b,
              layout: T,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              const S =
                  this.options.transition || g.getDefaultTransition() || I8,
                { onLayoutAnimationStart: C, onLayoutAnimationComplete: O } =
                  g.getProps(),
                M = !this.targetLayout || !K1(this.targetLayout, T),
                D = !y && b;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                D ||
                (y && (M || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                const R = { ...nf(S, "layout"), onPlay: C, onComplete: O };
                ((g.shouldReduceMotion || this.options.layoutRoot) &&
                  ((R.delay = 0), (R.type = !1)),
                  this.startAnimation(R),
                  this.setAnimationOrigin(v, D));
              } else
                (y || zg(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete());
              this.targetLayout = T;
            },
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(),
        this.root.nodes.remove(this));
      const d = this.getStack();
      (d && d.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        si(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(H8),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: d } = this.options;
      return d && d.getProps().transformTemplate;
    }
    willUpdate(d = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          Z1(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let v = 0; v < this.path.length; v++) {
        const y = this.path[v];
        ((y.shouldResetTransform = !0),
          y.updateScroll("snapshot"),
          y.options.layoutRoot && y.willUpdate(!1));
      }
      const { layoutId: m, layout: p } = this.options;
      if (m === void 0 && !p) return;
      const g = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = g
        ? g(this.latestValues, "")
        : void 0),
        this.updateSnapshot(),
        d && this.notifyListeners("willUpdate"));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        (this.unblockUpdate(),
          this.clearAllSnapshots(),
          this.nodes.forEach(Og));
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Pg);
        return;
      }
      ((this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(V8),
            this.nodes.forEach(P8),
            this.nodes.forEach(z8))
          : this.nodes.forEach(Pg),
        this.clearAllSnapshots());
      const m = vt.now();
      ((at.delta = Cn(0, 1e3 / 60, m - at.timestamp)),
        (at.timestamp = m),
        (at.isProcessing = !0),
        Nu.update.process(at),
        Nu.preRender.process(at),
        Nu.render.process(at),
        (at.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), sf.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(B8), this.sharedNodes.forEach(G8));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        Le.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Le.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !ut(this.snapshot.measuredBox.x) &&
          !ut(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let p = 0; p < this.path.length; p++) this.path[p].updateScroll();
      const d = this.layout;
      ((this.layout = this.measure(!1)),
        (this.layoutCorrected = Ye()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox));
      const { visualElement: m } = this.options;
      m &&
        m.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          d ? d.layoutBox : void 0,
        );
    }
    updateScroll(d = "measure") {
      let m = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === d &&
          (m = !1),
        m && this.instance)
      ) {
        const p = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: d,
          isRoot: p,
          offset: s(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : p,
        };
      }
    }
    resetTransform() {
      if (!o) return;
      const d =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        m = this.projectionDelta && !F1(this.projectionDelta),
        p = this.getTransformTemplate(),
        g = p ? p(this.latestValues, "") : void 0,
        v = g !== this.prevTransformTemplateValue;
      d &&
        this.instance &&
        (m || Ri(this.latestValues) || v) &&
        (o(this.instance, g),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(d = !0) {
      const m = this.measurePageBox();
      let p = this.removeElementScroll(m);
      return (
        d && (p = this.removeTransform(p)),
        X8(p),
        {
          animationId: this.root.animationId,
          measuredBox: m,
          layoutBox: p,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      const { visualElement: d } = this.options;
      if (!d) return Ye();
      const m = d.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(F8))) {
        const { scroll: g } = this.root;
        g && (Ma(m.x, g.offset.x), Ma(m.y, g.offset.y));
      }
      return m;
    }
    removeElementScroll(d) {
      const m = Ye();
      if ((Vt(m, d), this.scroll?.wasRoot)) return m;
      for (let p = 0; p < this.path.length; p++) {
        const g = this.path[p],
          { scroll: v, options: y } = g;
        g !== this.root &&
          v &&
          y.layoutScroll &&
          (v.wasRoot && Vt(m, d), Ma(m.x, v.offset.x), Ma(m.y, v.offset.y));
      }
      return m;
    }
    applyTransform(d, m = !1) {
      const p = Ye();
      Vt(p, d);
      for (let g = 0; g < this.path.length; g++) {
        const v = this.path[g];
        (!m &&
          v.options.layoutScroll &&
          v.scroll &&
          v !== v.root &&
          Ea(p, { x: -v.scroll.offset.x, y: -v.scroll.offset.y }),
          Ri(v.latestValues) && Ea(p, v.latestValues));
      }
      return (Ri(this.latestValues) && Ea(p, this.latestValues), p);
    }
    removeTransform(d) {
      const m = Ye();
      Vt(m, d);
      for (let p = 0; p < this.path.length; p++) {
        const g = this.path[p];
        if (!g.instance || !Ri(g.latestValues)) continue;
        gd(g.latestValues) && g.updateSnapshot();
        const v = Ye(),
          y = g.measurePageBox();
        (Vt(v, y),
          Ag(m, g.latestValues, g.snapshot ? g.snapshot.layoutBox : void 0, v));
      }
      return (Ri(this.latestValues) && Ag(m, this.latestValues), m);
    }
    setTargetDelta(d) {
      ((this.targetDelta = d),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0));
    }
    setOptions(d) {
      this.options = {
        ...this.options,
        ...d,
        crossfade: d.crossfade !== void 0 ? d.crossfade : !0,
      };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== at.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(d = !1) {
      const m = this.getLead();
      (this.isProjectionDirty || (this.isProjectionDirty = m.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = m.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = m.isSharedProjectionDirty));
      const p = !!this.resumingFrom || this !== m;
      if (
        !(
          d ||
          (p && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          this.parent?.isProjectionDirty ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: v, layoutId: y } = this.options;
      if (!(!this.layout || !(v || y))) {
        if (
          ((this.resolvedRelativeTargetAt = at.timestamp),
          !this.targetDelta && !this.relativeTarget)
        ) {
          const b = this.getClosestProjectingParent();
          b && b.layout && this.animationProgress !== 1
            ? ((this.relativeParent = b),
              this.forceRelativeParentToResolveTarget(),
              (this.relativeTarget = Ye()),
              (this.relativeTargetOrigin = Ye()),
              Is(
                this.relativeTargetOrigin,
                this.layout.layoutBox,
                b.layout.layoutBox,
              ),
              Vt(this.relativeTarget, this.relativeTargetOrigin))
            : (this.relativeParent = this.relativeTarget = void 0);
        }
        if (
          !(!this.relativeTarget && !this.targetDelta) &&
          (this.target ||
            ((this.target = Ye()), (this.targetWithTransforms = Ye())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              WS(this.target, this.relativeTarget, this.relativeParent.target))
            : this.targetDelta
              ? (this.resumingFrom
                  ? (this.target = this.applyTransform(this.layout.layoutBox))
                  : Vt(this.target, this.layout.layoutBox),
                _1(this.target, this.targetDelta))
              : Vt(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget)
        ) {
          this.attemptToResolveRelativeTarget = !1;
          const b = this.getClosestProjectingParent();
          b &&
          !!b.resumingFrom == !!this.resumingFrom &&
          !b.options.layoutScroll &&
          b.target &&
          this.animationProgress !== 1
            ? ((this.relativeParent = b),
              this.forceRelativeParentToResolveTarget(),
              (this.relativeTarget = Ye()),
              (this.relativeTargetOrigin = Ye()),
              Is(this.relativeTargetOrigin, this.target, b.target),
              Vt(this.relativeTarget, this.relativeTargetOrigin))
            : (this.relativeParent = this.relativeTarget = void 0);
        }
      }
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          gd(this.parent.latestValues) ||
          V1(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    calcProjection() {
      const d = this.getLead(),
        m = !!this.resumingFrom || this !== d;
      let p = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (p = !1),
        m &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (p = !1),
        this.resolvedRelativeTargetAt === at.timestamp && (p = !1),
        p)
      )
        return;
      const { layout: g, layoutId: v } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(g || v))
      )
        return;
      Vt(this.layoutCorrected, this.layout.layoutBox);
      const y = this.treeScale.x,
        b = this.treeScale.y;
      ($S(this.layoutCorrected, this.treeScale, this.path, m),
        d.layout &&
          !d.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((d.target = d.layout.layoutBox), (d.targetWithTransforms = Ye())));
      const { target: T } = d;
      if (!T) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      (!this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (Tg(this.prevProjectionDelta.x, this.projectionDelta.x),
          Tg(this.prevProjectionDelta.y, this.projectionDelta.y)),
        Ys(this.projectionDelta, this.layoutCorrected, T, this.latestValues),
        (this.treeScale.x !== y ||
          this.treeScale.y !== b ||
          !Dg(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !Dg(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", T)));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(d = !0) {
      if ((this.options.visualElement?.scheduleRender(), d)) {
        const m = this.getStack();
        m && m.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      ((this.prevProjectionDelta = Ta()),
        (this.projectionDelta = Ta()),
        (this.projectionDeltaWithTransform = Ta()));
    }
    setAnimationOrigin(d, m = !1) {
      const p = this.snapshot,
        g = p ? p.latestValues : {},
        v = { ...this.latestValues },
        y = Ta();
      ((!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !m));
      const b = Ye(),
        T = p ? p.source : void 0,
        S = this.layout ? this.layout.source : void 0,
        C = T !== S,
        O = this.getStack(),
        M = !O || O.members.length <= 1,
        D = !!(C && !M && this.options.crossfade === !0 && !this.path.some(Y8));
      this.animationProgress = 0;
      let R;
      ((this.mixTargetDelta = (U) => {
        const z = U / 1e3;
        (Lg(y.x, d.x, z),
          Lg(y.y, d.y, z),
          this.setTargetDelta(y),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Is(b, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            q8(this.relativeTarget, this.relativeTargetOrigin, b, z),
            R && C8(this.relativeTarget, R) && (this.isProjectionDirty = !1),
            R || (R = Ye()),
            Vt(R, this.relativeTarget)),
          C &&
            ((this.animationValues = v), S8(v, g, this.latestValues, z, D, M)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = z));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(d) {
      (this.notifyListeners("animationStart"),
        this.currentAnimation?.stop(),
        this.resumingFrom?.currentAnimation?.stop(),
        this.pendingAnimation &&
          (si(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = Le.update(() => {
          ((Vl.hasAnimatedSinceResize = !0),
            this.motionValue || (this.motionValue = ja(0)),
            (this.currentAnimation = v8(this.motionValue, [0, 1e3], {
              ...d,
              velocity: 0,
              isSync: !0,
              onUpdate: (m) => {
                (this.mixTargetDelta(m), d.onUpdate && d.onUpdate(m));
              },
              onStop: () => {},
              onComplete: () => {
                (d.onComplete && d.onComplete(), this.completeAnimation());
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const d = this.getStack();
      (d && d.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete"));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(D8),
        this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      const d = this.getLead();
      let {
        targetWithTransforms: m,
        target: p,
        layout: g,
        latestValues: v,
      } = d;
      if (!(!m || !p || !g)) {
        if (
          this !== d &&
          this.layout &&
          g &&
          W1(this.options.animationType, this.layout.layoutBox, g.layoutBox)
        ) {
          p = this.target || Ye();
          const y = ut(this.layout.layoutBox.x);
          ((p.x.min = d.target.x.min), (p.x.max = p.x.min + y));
          const b = ut(this.layout.layoutBox.y);
          ((p.y.min = d.target.y.min), (p.y.max = p.y.min + b));
        }
        (Vt(m, p),
          Ea(m, v),
          Ys(this.projectionDeltaWithTransform, this.layoutCorrected, m, v));
      }
    }
    registerSharedNode(d, m) {
      (this.sharedNodes.has(d) || this.sharedNodes.set(d, new N8()),
        this.sharedNodes.get(d).add(m));
      const g = m.options.initialPromotionConfig;
      m.promote({
        transition: g ? g.transition : void 0,
        preserveFollowOpacity:
          g && g.shouldPreserveFollowOpacity
            ? g.shouldPreserveFollowOpacity(m)
            : void 0,
      });
    }
    isLead() {
      const d = this.getStack();
      return d ? d.lead === this : !0;
    }
    getLead() {
      const { layoutId: d } = this.options;
      return d ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: d } = this.options;
      return d ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: d } = this.options;
      if (d) return this.root.sharedNodes.get(d);
    }
    promote({ needsReset: d, transition: m, preserveFollowOpacity: p } = {}) {
      const g = this.getStack();
      (g && g.promote(this, p),
        d && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        m && this.setOptions({ transition: m }));
    }
    relegate() {
      const d = this.getStack();
      return d ? d.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: d } = this.options;
      if (!d) return;
      let m = !1;
      const { latestValues: p } = d;
      if (
        ((p.z ||
          p.rotate ||
          p.rotateX ||
          p.rotateY ||
          p.rotateZ ||
          p.skewX ||
          p.skewY) &&
          (m = !0),
        !m)
      )
        return;
      const g = {};
      p.z && _u("z", d, g, this.animationValues);
      for (let v = 0; v < Vu.length; v++)
        (_u(`rotate${Vu[v]}`, d, g, this.animationValues),
          _u(`skew${Vu[v]}`, d, g, this.animationValues));
      d.render();
      for (const v in g)
        (d.setStaticValue(v, g[v]),
          this.animationValues && (this.animationValues[v] = g[v]));
      d.scheduleRender();
    }
    applyProjectionStyles(d, m) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        d.visibility = "hidden";
        return;
      }
      const p = this.getTransformTemplate();
      if (this.needsReset) {
        ((this.needsReset = !1),
          (d.visibility = ""),
          (d.opacity = ""),
          (d.pointerEvents = Bl(m?.pointerEvents) || ""),
          (d.transform = p ? p(this.latestValues, "") : "none"));
        return;
      }
      const g = this.getLead();
      if (!this.projectionDelta || !this.layout || !g.target) {
        (this.options.layoutId &&
          ((d.opacity =
            this.latestValues.opacity !== void 0
              ? this.latestValues.opacity
              : 1),
          (d.pointerEvents = Bl(m?.pointerEvents) || "")),
          this.hasProjected &&
            !Ri(this.latestValues) &&
            ((d.transform = p ? p({}, "") : "none"), (this.hasProjected = !1)));
        return;
      }
      d.visibility = "";
      const v = g.animationValues || g.latestValues;
      this.applyTransformsToTarget();
      let y = R8(this.projectionDeltaWithTransform, this.treeScale, v);
      (p && (y = p(v, y)), (d.transform = y));
      const { x: b, y: T } = this.projectionDelta;
      ((d.transformOrigin = `${b.origin * 100}% ${T.origin * 100}% 0`),
        g.animationValues
          ? (d.opacity =
              g === this
                ? (v.opacity ?? this.latestValues.opacity ?? 1)
                : this.preserveOpacity
                  ? this.latestValues.opacity
                  : v.opacityExit)
          : (d.opacity =
              g === this
                ? v.opacity !== void 0
                  ? v.opacity
                  : ""
                : v.opacityExit !== void 0
                  ? v.opacityExit
                  : 0));
      for (const S in $s) {
        if (v[S] === void 0) continue;
        const { correct: C, applyTo: O, isCSSVariable: M } = $s[S],
          D = y === "none" ? v[S] : C(v[S], g);
        if (O) {
          const R = O.length;
          for (let U = 0; U < R; U++) d[O[U]] = D;
        } else
          M ? (this.options.visualElement.renderState.vars[S] = D) : (d[S] = D);
      }
      this.options.layoutId &&
        (d.pointerEvents = g === this ? Bl(m?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach((d) => d.currentAnimation?.stop()),
        this.root.nodes.forEach(Og),
        this.root.sharedNodes.clear());
    }
  };
}
function P8(t) {
  t.updateLayout();
}
function z8(t) {
  const i = t.resumeFrom?.snapshot || t.snapshot;
  if (t.isLead() && t.layout && i && t.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: r } = t.layout,
      { animationType: o } = t.options,
      c = i.source !== t.layout.source;
    o === "size"
      ? Ut((v) => {
          const y = c ? i.measuredBox[v] : i.layoutBox[v],
            b = ut(y);
          ((y.min = s[v].min), (y.max = y.min + b));
        })
      : W1(o, i.layoutBox, s) &&
        Ut((v) => {
          const y = c ? i.measuredBox[v] : i.layoutBox[v],
            b = ut(s[v]);
          ((y.max = y.min + b),
            t.relativeTarget &&
              !t.currentAnimation &&
              ((t.isProjectionDirty = !0),
              (t.relativeTarget[v].max = t.relativeTarget[v].min + b)));
        });
    const d = Ta();
    Ys(d, s, i.layoutBox);
    const m = Ta();
    c ? Ys(m, t.applyTransform(r, !0), i.measuredBox) : Ys(m, s, i.layoutBox);
    const p = !F1(d);
    let g = !1;
    if (!t.resumeFrom) {
      const v = t.getClosestProjectingParent();
      if (v && !v.resumeFrom) {
        const { snapshot: y, layout: b } = v;
        if (y && b) {
          const T = Ye();
          Is(T, i.layoutBox, y.layoutBox);
          const S = Ye();
          (Is(S, s, b.layoutBox),
            K1(T, S) || (g = !0),
            v.options.layoutRoot &&
              ((t.relativeTarget = S),
              (t.relativeTargetOrigin = T),
              (t.relativeParent = v)));
        }
      }
    }
    t.notifyListeners("didUpdate", {
      layout: s,
      snapshot: i,
      delta: m,
      layoutDelta: d,
      hasLayoutChanged: p,
      hasRelativeLayoutChanged: g,
    });
  } else if (t.isLead()) {
    const { onExitComplete: s } = t.options;
    s && s();
  }
  t.options.transition = void 0;
}
function L8(t) {
  t.parent &&
    (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty),
    t.isSharedProjectionDirty ||
      (t.isSharedProjectionDirty = !!(
        t.isProjectionDirty ||
        t.parent.isProjectionDirty ||
        t.parent.isSharedProjectionDirty
      )),
    t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function k8(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function B8(t) {
  t.clearSnapshot();
}
function Og(t) {
  t.clearMeasurements();
}
function Pg(t) {
  t.isLayoutDirty = !1;
}
function V8(t) {
  const { visualElement: i } = t.options;
  (i && i.getProps().onBeforeLayoutMeasure && i.notify("BeforeLayoutMeasure"),
    t.resetTransform());
}
function zg(t) {
  (t.finishAnimation(),
    (t.targetDelta = t.relativeTarget = t.target = void 0),
    (t.isProjectionDirty = !0));
}
function _8(t) {
  t.resolveTargetDelta();
}
function U8(t) {
  t.calcProjection();
}
function H8(t) {
  t.resetSkewAndRotation();
}
function G8(t) {
  t.removeLeadSnapshot();
}
function Lg(t, i, s) {
  ((t.translate = Be(i.translate, 0, s)),
    (t.scale = Be(i.scale, 1, s)),
    (t.origin = i.origin),
    (t.originPoint = i.originPoint));
}
function kg(t, i, s, r) {
  ((t.min = Be(i.min, s.min, r)), (t.max = Be(i.max, s.max, r)));
}
function q8(t, i, s, r) {
  (kg(t.x, i.x, s.x, r), kg(t.y, i.y, s.y, r));
}
function Y8(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const I8 = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  Bg = (t) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(t),
  Vg = Bg("applewebkit/") && !Bg("chrome/") ? Math.round : Ht;
function _g(t) {
  ((t.min = Vg(t.min)), (t.max = Vg(t.max)));
}
function X8(t) {
  (_g(t.x), _g(t.y));
}
function W1(t, i, s) {
  return (
    t === "position" || (t === "preserve-aspect" && !QS(Rg(i), Rg(s), 0.2))
  );
}
function F8(t) {
  return t !== t.root && t.scroll?.wasRoot;
}
const K8 = Q1({
    attachResizeListener: (t, i) => er(t, "resize", i),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body.scrollLeft,
      y: document.documentElement.scrollTop || document.body.scrollTop,
    }),
    checkIsScrollRoot: () => !0,
  }),
  Uu = { current: void 0 },
  $1 = Q1({
    measureScroll: (t) => ({ x: t.scrollLeft, y: t.scrollTop }),
    defaultParent: () => {
      if (!Uu.current) {
        const t = new K8({});
        (t.mount(window), t.setOptions({ layoutScroll: !0 }), (Uu.current = t));
      }
      return Uu.current;
    },
    resetTransform: (t, i) => {
      t.style.transform = i !== void 0 ? i : "none";
    },
    checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed",
  }),
  Z8 = {
    pan: { Feature: h8 },
    drag: { Feature: f8, ProjectionNode: $1, MeasureLayout: Y1 },
  };
function Ug(t, i, s) {
  const { props: r } = t;
  t.animationState &&
    r.whileHover &&
    t.animationState.setActive("whileHover", s === "Start");
  const o = "onHover" + s,
    c = r[o];
  c && Le.postRender(() => c(i, lr(i)));
}
class Q8 extends oi {
  mount() {
    const { current: i } = this.node;
    i &&
      (this.unmount = j3(
        i,
        (s, r) => (Ug(this.node, r, "Start"), (o) => Ug(this.node, o, "End")),
      ));
  }
  unmount() {}
}
class W8 extends oi {
  constructor() {
    (super(...arguments), (this.isActive = !1));
  }
  onFocus() {
    let i = !1;
    try {
      i = this.node.current.matches(":focus-visible");
    } catch {
      i = !0;
    }
    !i ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = ar(
      er(this.node.current, "focus", () => this.onFocus()),
      er(this.node.current, "blur", () => this.onBlur()),
    );
  }
  unmount() {}
}
function Hg(t, i, s) {
  const { props: r } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled) return;
  t.animationState &&
    r.whileTap &&
    t.animationState.setActive("whileTap", s === "Start");
  const o = "onTap" + (s === "End" ? "" : s),
    c = r[o];
  c && Le.postRender(() => c(i, lr(i)));
}
class $8 extends oi {
  mount() {
    const { current: i } = this.node;
    i &&
      (this.unmount = D3(
        i,
        (s, r) => (
          Hg(this.node, r, "Start"),
          (o, { success: c }) => Hg(this.node, o, c ? "End" : "Cancel")
        ),
        { useGlobalTarget: this.node.props.globalTapTarget },
      ));
  }
  unmount() {}
}
const xd = new WeakMap(),
  Hu = new WeakMap(),
  J8 = (t) => {
    const i = xd.get(t.target);
    i && i(t);
  },
  e6 = (t) => {
    t.forEach(J8);
  };
function t6({ root: t, ...i }) {
  const s = t || document;
  Hu.has(s) || Hu.set(s, {});
  const r = Hu.get(s),
    o = JSON.stringify(i);
  return (
    r[o] || (r[o] = new IntersectionObserver(e6, { root: t, ...i })),
    r[o]
  );
}
function n6(t, i, s) {
  const r = t6(i);
  return (
    xd.set(t, s),
    r.observe(t),
    () => {
      (xd.delete(t), r.unobserve(t));
    }
  );
}
const i6 = { some: 0, all: 1 };
class a6 extends oi {
  constructor() {
    (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
  }
  startObserver() {
    this.unmount();
    const { viewport: i = {} } = this.node.getProps(),
      { root: s, margin: r, amount: o = "some", once: c } = i,
      d = {
        root: s ? s.current : void 0,
        rootMargin: r,
        threshold: typeof o == "number" ? o : i6[o],
      },
      m = (p) => {
        const { isIntersecting: g } = p;
        if (
          this.isInView === g ||
          ((this.isInView = g), c && !g && this.hasEnteredView)
        )
          return;
        (g && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", g));
        const { onViewportEnter: v, onViewportLeave: y } = this.node.getProps(),
          b = g ? v : y;
        b && b(p);
      };
    return n6(this.node.current, d, m);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: i, prevProps: s } = this.node;
    ["amount", "margin", "root"].some(s6(i, s)) && this.startObserver();
  }
  unmount() {}
}
function s6({ viewport: t = {} }, { viewport: i = {} } = {}) {
  return (s) => t[s] !== i[s];
}
const r6 = {
    inView: { Feature: a6 },
    tap: { Feature: $8 },
    focus: { Feature: W8 },
    hover: { Feature: Q8 },
  },
  l6 = { layout: { ProjectionNode: $1, MeasureLayout: Y1 } },
  bd = { current: null },
  J1 = { current: !1 };
function o6() {
  if (((J1.current = !0), !!kd))
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"),
        i = () => (bd.current = t.matches);
      (t.addEventListener("change", i), i());
    } else bd.current = !1;
}
const c6 = new WeakMap();
function u6(t, i, s) {
  for (const r in i) {
    const o = i[r],
      c = s[r];
    if (ot(o)) t.addValue(r, o);
    else if (ot(c)) t.addValue(r, ja(o, { owner: t }));
    else if (c !== o)
      if (t.hasValue(r)) {
        const d = t.getValue(r);
        d.liveStyle === !0 ? d.jump(o) : d.hasAnimated || d.set(o);
      } else {
        const d = t.getStaticValue(r);
        t.addValue(r, ja(d !== void 0 ? d : o, { owner: t }));
      }
  }
  for (const r in s) i[r] === void 0 && t.removeValue(r);
  return i;
}
const Gg = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
class d6 {
  scrapeMotionValuesFromProps(i, s, r) {
    return {};
  }
  constructor(
    {
      parent: i,
      props: s,
      presenceContext: r,
      reducedMotionConfig: o,
      blockInitialAnimation: c,
      visualState: d,
    },
    m = {},
  ) {
    ((this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.values = new Map()),
      (this.KeyframeResolver = ef),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection,
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const b = vt.now();
        this.renderScheduledAt < b &&
          ((this.renderScheduledAt = b), Le.render(this.render, !1, !0));
      }));
    const { latestValues: p, renderState: g } = d;
    ((this.latestValues = p),
      (this.baseTarget = { ...p }),
      (this.initialValues = s.initial ? { ...p } : {}),
      (this.renderState = g),
      (this.parent = i),
      (this.props = s),
      (this.presenceContext = r),
      (this.depth = i ? i.depth + 1 : 0),
      (this.reducedMotionConfig = o),
      (this.options = m),
      (this.blockInitialAnimation = !!c),
      (this.isControllingVariants = io(s)),
      (this.isVariantNode = x1(s)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(i && i.current)));
    const { willChange: v, ...y } = this.scrapeMotionValuesFromProps(
      s,
      {},
      this,
    );
    for (const b in y) {
      const T = y[b];
      p[b] !== void 0 && ot(T) && T.set(p[b], !1);
    }
  }
  mount(i) {
    ((this.current = i),
      c6.set(i, this),
      this.projection && !this.projection.instance && this.projection.mount(i),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((s, r) => this.bindToMotionValue(r, s)),
      J1.current || o6(),
      (this.shouldReduceMotion =
        this.reducedMotionConfig === "never"
          ? !1
          : this.reducedMotionConfig === "always"
            ? !0
            : bd.current),
      this.parent && this.parent.children.add(this),
      this.update(this.props, this.presenceContext));
  }
  unmount() {
    (this.projection && this.projection.unmount(),
      si(this.notifyUpdate),
      si(this.render),
      this.valueSubscriptions.forEach((i) => i()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent && this.parent.children.delete(this));
    for (const i in this.events) this.events[i].clear();
    for (const i in this.features) {
      const s = this.features[i];
      s && (s.unmount(), (s.isMounted = !1));
    }
    this.current = null;
  }
  bindToMotionValue(i, s) {
    this.valueSubscriptions.has(i) && this.valueSubscriptions.get(i)();
    const r = Pa.has(i);
    r && this.onBindTransform && this.onBindTransform();
    const o = s.on("change", (m) => {
        ((this.latestValues[i] = m),
          this.props.onUpdate && Le.preRender(this.notifyUpdate),
          r && this.projection && (this.projection.isTransformDirty = !0));
      }),
      c = s.on("renderRequest", this.scheduleRender);
    let d;
    (window.MotionCheckAppearSync &&
      (d = window.MotionCheckAppearSync(this, i, s)),
      this.valueSubscriptions.set(i, () => {
        (o(), c(), d && d(), s.owner && s.stop());
      }));
  }
  sortNodePosition(i) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== i.type
      ? 0
      : this.sortInstanceNodePosition(this.current, i.current);
  }
  updateFeatures() {
    let i = "animation";
    for (i in Ca) {
      const s = Ca[i];
      if (!s) continue;
      const { isEnabled: r, Feature: o } = s;
      if (
        (!this.features[i] &&
          o &&
          r(this.props) &&
          (this.features[i] = new o(this)),
        this.features[i])
      ) {
        const c = this.features[i];
        c.isMounted ? c.update() : (c.mount(), (c.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : Ye();
  }
  getStaticValue(i) {
    return this.latestValues[i];
  }
  setStaticValue(i, s) {
    this.latestValues[i] = s;
  }
  update(i, s) {
    ((i.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = i),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = s));
    for (let r = 0; r < Gg.length; r++) {
      const o = Gg[r];
      this.propEventSubscriptions[o] &&
        (this.propEventSubscriptions[o](),
        delete this.propEventSubscriptions[o]);
      const c = "on" + o,
        d = i[c];
      d && (this.propEventSubscriptions[o] = this.on(o, d));
    }
    ((this.prevMotionValues = u6(
      this,
      this.scrapeMotionValuesFromProps(i, this.prevProps, this),
      this.prevMotionValues,
    )),
      this.handleChildMotionValue && this.handleChildMotionValue());
  }
  getProps() {
    return this.props;
  }
  getVariant(i) {
    return this.props.variants ? this.props.variants[i] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
        ? this.parent.getClosestVariantNode()
        : void 0;
  }
  addVariantChild(i) {
    const s = this.getClosestVariantNode();
    if (s)
      return (
        s.variantChildren && s.variantChildren.add(i),
        () => s.variantChildren.delete(i)
      );
  }
  addValue(i, s) {
    const r = this.values.get(i);
    s !== r &&
      (r && this.removeValue(i),
      this.bindToMotionValue(i, s),
      this.values.set(i, s),
      (this.latestValues[i] = s.get()));
  }
  removeValue(i) {
    this.values.delete(i);
    const s = this.valueSubscriptions.get(i);
    (s && (s(), this.valueSubscriptions.delete(i)),
      delete this.latestValues[i],
      this.removeValueFromRenderState(i, this.renderState));
  }
  hasValue(i) {
    return this.values.has(i);
  }
  getValue(i, s) {
    if (this.props.values && this.props.values[i]) return this.props.values[i];
    let r = this.values.get(i);
    return (
      r === void 0 &&
        s !== void 0 &&
        ((r = ja(s === null ? void 0 : s, { owner: this })),
        this.addValue(i, r)),
      r
    );
  }
  readValue(i, s) {
    let r =
      this.latestValues[i] !== void 0 || !this.current
        ? this.latestValues[i]
        : (this.getBaseTargetFromProps(this.props, i) ??
          this.readValueFromInstance(this.current, i, this.options));
    return (
      r != null &&
        (typeof r == "string" && (jv(r) || Nv(r))
          ? (r = parseFloat(r))
          : !z3(r) && ri.test(s) && (r = u1(i, s)),
        this.setBaseTarget(i, ot(r) ? r.get() : r)),
      ot(r) ? r.get() : r
    );
  }
  setBaseTarget(i, s) {
    this.baseTarget[i] = s;
  }
  getBaseTarget(i) {
    const { initial: s } = this.props;
    let r;
    if (typeof s == "string" || typeof s == "object") {
      const c = mf(this.props, s, this.presenceContext?.custom);
      c && (r = c[i]);
    }
    if (s && r !== void 0) return r;
    const o = this.getBaseTargetFromProps(this.props, i);
    return o !== void 0 && !ot(o)
      ? o
      : this.initialValues[i] !== void 0 && r === void 0
        ? void 0
        : this.baseTarget[i];
  }
  on(i, s) {
    return (
      this.events[i] || (this.events[i] = new Gd()),
      this.events[i].add(s)
    );
  }
  notify(i, ...s) {
    this.events[i] && this.events[i].notify(...s);
  }
}
class ey extends d6 {
  constructor() {
    (super(...arguments), (this.KeyframeResolver = S3));
  }
  sortInstanceNodePosition(i, s) {
    return i.compareDocumentPosition(s) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(i, s) {
    return i.style ? i.style[s] : void 0;
  }
  removeValueFromRenderState(i, { vars: s, style: r }) {
    (delete s[i], delete r[i]);
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: i } = this.props;
    ot(i) &&
      (this.childSubscription = i.on("change", (s) => {
        this.current && (this.current.textContent = `${s}`);
      }));
  }
}
function ty(t, { style: i, vars: s }, r, o) {
  const c = t.style;
  let d;
  for (d in i) c[d] = i[d];
  o?.applyProjectionStyles(c, r);
  for (d in s) c.setProperty(d, s[d]);
}
function f6(t) {
  return window.getComputedStyle(t);
}
class h6 extends ey {
  constructor() {
    (super(...arguments), (this.type = "html"), (this.renderInstance = ty));
  }
  readValueFromInstance(i, s) {
    if (Pa.has(s)) return this.projection?.isProjecting ? ld(s) : Hw(i, s);
    {
      const r = f6(i),
        o = (Id(s) ? r.getPropertyValue(s) : r[s]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(i, { transformPagePoint: s }) {
    return U1(i, s);
  }
  build(i, s, r) {
    df(i, s, r.transformTemplate);
  }
  scrapeMotionValuesFromProps(i, s, r) {
    return pf(i, s, r);
  }
}
const ny = new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust",
]);
function m6(t, i, s, r) {
  ty(t, i, void 0, r);
  for (const o in i.attrs) t.setAttribute(ny.has(o) ? o : uf(o), i.attrs[o]);
}
class p6 extends ey {
  constructor() {
    (super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = Ye));
  }
  getBaseTargetFromProps(i, s) {
    return i[s];
  }
  readValueFromInstance(i, s) {
    if (Pa.has(s)) {
      const r = c1(s);
      return (r && r.default) || 0;
    }
    return ((s = ny.has(s) ? s : uf(s)), i.getAttribute(s));
  }
  scrapeMotionValuesFromProps(i, s, r) {
    return N1(i, s, r);
  }
  build(i, s, r) {
    E1(i, s, this.isSVGTag, r.transformTemplate, r.style);
  }
  renderInstance(i, s, r, o) {
    m6(i, s, r, o);
  }
  mount(i) {
    ((this.isSVGTag = j1(i.tagName)), super.mount(i));
  }
}
const g6 = (t, i) =>
    hf(t) ? new p6(i) : new h6(i, { allowProjection: t !== A.Fragment }),
  v6 = yS({ ...GS, ...r6, ...Z8, ...l6 }, g6),
  oe = q3(v6);
function y6(t) {
  t.values.forEach((i) => i.stop());
}
function wd(t, i) {
  [...i].reverse().forEach((r) => {
    const o = t.getVariant(r);
    (o && gf(t, o),
      t.variantChildren &&
        t.variantChildren.forEach((c) => {
          wd(c, i);
        }));
  });
}
function x6(t, i) {
  if (Array.isArray(i)) return wd(t, i);
  if (typeof i == "string") return wd(t, [i]);
  gf(t, i);
}
function b6() {
  const t = new Set(),
    i = {
      subscribe(s) {
        return (t.add(s), () => void t.delete(s));
      },
      start(s, r) {
        const o = [];
        return (
          t.forEach((c) => {
            o.push(O1(c, s, { transitionOverride: r }));
          }),
          Promise.all(o)
        );
      },
      set(s) {
        return t.forEach((r) => {
          x6(r, s);
        });
      },
      stop() {
        t.forEach((s) => {
          y6(s);
        });
      },
      mount() {
        return () => {
          i.stop();
        };
      },
    };
  return i;
}
function w6() {
  const t = Jl(b6);
  return (Bd(t.mount, []), t);
}
const S6 = w6;
var iy = {
    color: void 0,
    size: void 0,
    className: void 0,
    style: void 0,
    attr: void 0,
  },
  qg = Re.createContext && Re.createContext(iy),
  T6 = ["attr", "size", "title"];
function M6(t, i) {
  if (t == null) return {};
  var s = E6(t, i),
    r,
    o;
  if (Object.getOwnPropertySymbols) {
    var c = Object.getOwnPropertySymbols(t);
    for (o = 0; o < c.length; o++)
      ((r = c[o]),
        !(i.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(t, r) &&
          (s[r] = t[r]));
  }
  return s;
}
function E6(t, i) {
  if (t == null) return {};
  var s = {};
  for (var r in t)
    if (Object.prototype.hasOwnProperty.call(t, r)) {
      if (i.indexOf(r) >= 0) continue;
      s[r] = t[r];
    }
  return s;
}
function Xl() {
  return (
    (Xl = Object.assign
      ? Object.assign.bind()
      : function (t) {
          for (var i = 1; i < arguments.length; i++) {
            var s = arguments[i];
            for (var r in s)
              Object.prototype.hasOwnProperty.call(s, r) && (t[r] = s[r]);
          }
          return t;
        }),
    Xl.apply(this, arguments)
  );
}
function Yg(t, i) {
  var s = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    (i &&
      (r = r.filter(function (o) {
        return Object.getOwnPropertyDescriptor(t, o).enumerable;
      })),
      s.push.apply(s, r));
  }
  return s;
}
function Fl(t) {
  for (var i = 1; i < arguments.length; i++) {
    var s = arguments[i] != null ? arguments[i] : {};
    i % 2
      ? Yg(Object(s), !0).forEach(function (r) {
          A6(t, r, s[r]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(s))
        : Yg(Object(s)).forEach(function (r) {
            Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(s, r));
          });
  }
  return t;
}
function A6(t, i, s) {
  return (
    (i = j6(i)),
    i in t
      ? Object.defineProperty(t, i, {
          value: s,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (t[i] = s),
    t
  );
}
function j6(t) {
  var i = C6(t, "string");
  return typeof i == "symbol" ? i : i + "";
}
function C6(t, i) {
  if (typeof t != "object" || !t) return t;
  var s = t[Symbol.toPrimitive];
  if (s !== void 0) {
    var r = s.call(t, i);
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (i === "string" ? String : Number)(t);
}
function ay(t) {
  return (
    t &&
    t.map((i, s) =>
      Re.createElement(i.tag, Fl({ key: s }, i.attr), ay(i.child)),
    )
  );
}
function de(t) {
  return (i) =>
    Re.createElement(N6, Xl({ attr: Fl({}, t.attr) }, i), ay(t.child));
}
function N6(t) {
  var i = (s) => {
    var { attr: r, size: o, title: c } = t,
      d = M6(t, T6),
      m = o || s.size || "1em",
      p;
    return (
      s.className && (p = s.className),
      t.className && (p = (p ? p + " " : "") + t.className),
      Re.createElement(
        "svg",
        Xl(
          { stroke: "currentColor", fill: "currentColor", strokeWidth: "0" },
          s.attr,
          r,
          d,
          {
            className: p,
            style: Fl(Fl({ color: t.color || s.color }, s.style), t.style),
            height: m,
            width: m,
            xmlns: "http://www.w3.org/2000/svg",
          },
        ),
        c && Re.createElement("title", null, c),
        t.children,
      )
    );
  };
  return qg !== void 0
    ? Re.createElement(qg.Consumer, null, (s) => i(s))
    : i(iy);
}
function sy(t) {
  return de({
    attr: { viewBox: "0 0 320 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z",
        },
        child: [],
      },
    ],
  })(t);
}
function ry(t) {
  return de({
    attr: { viewBox: "0 0 448 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
        },
        child: [],
      },
    ],
  })(t);
}
function R6(t) {
  return de({
    attr: { viewBox: "0 0 448 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z",
        },
        child: [],
      },
    ],
  })(t);
}
function D6(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z",
        },
        child: [],
      },
    ],
  })(t);
}
function O6(t) {
  return de({
    attr: { viewBox: "0 0 448 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z",
        },
        child: [],
      },
    ],
  })(t);
}
function P6(t) {
  return de({
    attr: { viewBox: "0 0 576 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z",
        },
        child: [],
      },
    ],
  })(t);
}
function z6(t) {
  return de({
    attr: { viewBox: "0 0 448 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z",
        },
        child: [],
      },
    ],
  })(t);
}
function L6(t) {
  return de({
    attr: { viewBox: "0 0 448 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M190.5 66.9l22.2-22.2c9.4-9.4 24.6-9.4 33.9 0L441 239c9.4 9.4 9.4 24.6 0 33.9L246.6 467.3c-9.4 9.4-24.6 9.4-33.9 0l-22.2-22.2c-9.5-9.5-9.3-25 .4-34.3L311.4 296H24c-13.3 0-24-10.7-24-24v-32c0-13.3 10.7-24 24-24h287.4L190.9 101.2c-9.8-9.3-10-24.8-.4-34.3z",
        },
        child: [],
      },
    ],
  })(t);
}
function k6(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M509.5 184.6L458.9 32.8C452.4 13.2 434.1 0 413.4 0H272v192h238.7c-.4-2.5-.4-5-1.2-7.4zM240 0H98.6c-20.7 0-39 13.2-45.5 32.8L2.5 184.6c-.8 2.4-.8 4.9-1.2 7.4H240V0zM0 224v240c0 26.5 21.5 48 48 48h416c26.5 0 48-21.5 48-48V224H0z",
        },
        child: [],
      },
    ],
  })(t);
}
function B6(t) {
  return de({
    attr: { viewBox: "0 0 496 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M248 8C111.03 8 0 119.03 0 256s111.03 248 248 248 248-111.03 248-248S384.97 8 248 8zm0 432c-101.69 0-184-82.29-184-184 0-101.69 82.29-184 184-184 101.69 0 184 82.29 184 184 0 101.69-82.29 184-184 184zm0-312c-70.69 0-128 57.31-128 128s57.31 128 128 128 128-57.31 128-128-57.31-128-128-128zm0 192c-35.29 0-64-28.71-64-64s28.71-64 64-64 64 28.71 64 64-28.71 64-64 64z",
        },
        child: [],
      },
    ],
  })(t);
}
function V6(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M216 0h80c13.3 0 24 10.7 24 24v168h87.7c17.8 0 26.7 21.5 14.1 34.1L269.7 378.3c-7.5 7.5-19.8 7.5-27.3 0L90.1 226.1c-12.6-12.6-3.7-34.1 14.1-34.1H192V24c0-13.3 10.7-24 24-24zm296 376v112c0 13.3-10.7 24-24 24H24c-13.3 0-24-10.7-24-24V376c0-13.3 10.7-24 24-24h146.7l49 49c20.1 20.1 52.5 20.1 72.6 0l49-49H488c13.3 0 24 10.7 24 24zm-124 88c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20zm64 0c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20z",
        },
        child: [],
      },
    ],
  })(t);
}
function _6(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z",
        },
        child: [],
      },
    ],
  })(t);
}
function U6(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M0 168v-16c0-13.255 10.745-24 24-24h360V80c0-21.367 25.899-32.042 40.971-16.971l80 80c9.372 9.373 9.372 24.569 0 33.941l-80 80C409.956 271.982 384 261.456 384 240v-48H24c-13.255 0-24-10.745-24-24zm488 152H128v-48c0-21.314-25.862-32.08-40.971-16.971l-80 80c-9.372 9.373-9.372 24.569 0 33.941l80 80C102.057 463.997 128 453.437 128 432v-48h360c13.255 0 24-10.745 24-24v-16c0-13.255-10.745-24-24-24z",
        },
        child: [],
      },
    ],
  })(t);
}
function H6(t) {
  return de({
    attr: { viewBox: "0 0 576 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M569.517 440.013C587.975 472.007 564.806 512 527.94 512H48.054c-36.937 0-59.999-40.055-41.577-71.987L246.423 23.985c18.467-32.009 64.72-31.951 83.154 0l239.94 416.028zM288 354c-25.405 0-46 20.595-46 46s20.595 46 46 46 46-20.595 46-46-20.595-46-46-46zm-43.673-165.346l7.418 136c.347 6.364 5.609 11.346 11.982 11.346h48.546c6.373 0 11.635-4.982 11.982-11.346l7.418-136c.375-6.874-5.098-12.654-11.982-12.654h-63.383c-6.884 0-12.356 5.78-11.981 12.654z",
        },
        child: [],
      },
    ],
  })(t);
}
function ly(t) {
  return de({
    attr: { viewBox: "0 0 576 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M572.52 241.4C518.29 135.59 410.93 64 288 64S57.68 135.64 3.48 241.41a32.35 32.35 0 0 0 0 29.19C57.71 376.41 165.07 448 288 448s230.32-71.64 284.52-177.41a32.35 32.35 0 0 0 0-29.19zM288 400a144 144 0 1 1 144-144 143.93 143.93 0 0 1-144 144zm0-240a95.31 95.31 0 0 0-25.31 3.79 47.85 47.85 0 0 1-66.9 66.9A95.78 95.78 0 1 0 288 160z",
        },
        child: [],
      },
    ],
  })(t);
}
function Vs(t) {
  return de({
    attr: { viewBox: "0 0 576 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z",
        },
        child: [],
      },
    ],
  })(t);
}
function G6(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M464 448H48c-26.51 0-48-21.49-48-48V112c0-26.51 21.49-48 48-48h416c26.51 0 48 21.49 48 48v288c0 26.51-21.49 48-48 48zM112 120c-30.928 0-56 25.072-56 56s25.072 56 56 56 56-25.072 56-56-25.072-56-56-56zM64 384h384V272l-87.515-87.515c-4.686-4.686-12.284-4.686-16.971 0L208 320l-55.515-55.515c-4.686-4.686-12.284-4.686-16.971 0L64 336v48z",
        },
        child: [],
      },
    ],
  })(t);
}
function q6(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M256 8C119.043 8 8 119.083 8 256c0 136.997 111.043 248 248 248s248-111.003 248-248C504 119.083 392.957 8 256 8zm0 110c23.196 0 42 18.804 42 42s-18.804 42-42 42-42-18.804-42-42 18.804-42 42-42zm56 254c0 6.627-5.373 12-12 12h-88c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h12v-64h-12c-6.627 0-12-5.373-12-12v-24c0-6.627 5.373-12 12-12h64c6.627 0 12 5.373 12 12v100h12c6.627 0 12 5.373 12 12v24z",
        },
        child: [],
      },
    ],
  })(t);
}
function Y6(t) {
  return de({
    attr: { viewBox: "0 0 640 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M512.9 192c-14.9-.1-29.1 2.3-42.4 6.9L437.6 144H520c13.3 0 24-10.7 24-24V88c0-13.3-10.7-24-24-24h-45.3c-6.8 0-13.3 2.9-17.8 7.9l-37.5 41.7-22.8-38C392.2 68.4 384.4 64 376 64h-80c-8.8 0-16 7.2-16 16v16c0 8.8 7.2 16 16 16h66.4l19.2 32H227.9c-17.7-23.1-44.9-40-99.9-40H72.5C59 104 47.7 115 48 128.5c.2 13 10.9 23.5 24 23.5h56c24.5 0 38.7 10.9 47.8 24.8l-11.3 20.5c-13-3.9-26.9-5.7-41.3-5.2C55.9 194.5 1.6 249.6 0 317c-1.6 72.1 56.3 131 128 131 59.6 0 109.7-40.8 124-96h84.2c13.7 0 24.6-11.4 24-25.1-2.1-47.1 17.5-93.7 56.2-125l12.5 20.8c-27.6 23.7-45.1 58.9-44.8 98.2.5 69.6 57.2 126.5 126.8 127.1 71.6.7 129.8-57.5 129.2-129.1-.7-69.6-57.6-126.4-127.2-126.9zM128 400c-44.1 0-80-35.9-80-80s35.9-80 80-80c4.2 0 8.4.3 12.5 1L99 316.4c-8.8 16 2.8 35.6 21 35.6h81.3c-12.4 28.2-40.6 48-73.3 48zm463.9-75.6c-2.2 40.6-35 73.4-75.5 75.5-46.1 2.5-84.4-34.3-84.4-79.9 0-21.4 8.4-40.8 22.1-55.1l49.4 82.4c4.5 7.6 14.4 10 22 5.5l13.7-8.2c7.6-4.5 10-14.4 5.5-22l-48.6-80.9c5.2-1.1 10.5-1.6 15.9-1.6 45.6-.1 82.3 38.2 79.9 84.3z",
        },
        child: [],
      },
    ],
  })(t);
}
function Sd(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z",
        },
        child: [],
      },
    ],
  })(t);
}
function I6(t) {
  return de({
    attr: { viewBox: "0 0 448 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M416 208H272V64c0-17.67-14.33-32-32-32h-32c-17.67 0-32 14.33-32 32v144H32c-17.67 0-32 14.33-32 32v32c0 17.67 14.33 32 32 32h144v144c0 17.67 14.33 32 32 32h32c17.67 0 32-14.33 32-32V304h144c17.67 0 32-14.33 32-32v-32c0-17.67-14.33-32-32-32z",
        },
        child: [],
      },
    ],
  })(t);
}
function X6(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M505.04 442.66l-99.71-99.69c-4.5-4.5-10.6-7-17-7h-16.3c27.6-35.3 44-79.69 44-127.99C416.03 93.09 322.92 0 208.02 0S0 93.09 0 207.98s93.11 207.98 208.02 207.98c48.3 0 92.71-16.4 128.01-44v16.3c0 6.4 2.5 12.5 7 17l99.71 99.69c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.59.1-33.99zm-297.02-90.7c-79.54 0-144-64.34-144-143.98 0-79.53 64.35-143.98 144-143.98 79.54 0 144 64.34 144 143.98 0 79.53-64.35 143.98-144 143.98zm.02-239.96c-40.78 0-73.84 33.05-73.84 73.83 0 32.96 48.26 93.05 66.75 114.86a9.24 9.24 0 0 0 14.18 0c18.49-21.81 66.75-81.89 66.75-114.86 0-40.78-33.06-73.83-73.84-73.83zm0 96c-13.26 0-24-10.75-24-24 0-13.26 10.75-24 24-24s24 10.74 24 24c0 13.25-10.75 24-24 24z",
        },
        child: [],
      },
    ],
  })(t);
}
function F6(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M466.5 83.7l-192-80a48.15 48.15 0 0 0-36.9 0l-192 80C27.7 91.1 16 108.6 16 128c0 198.5 114.5 335.7 221.5 380.3 11.8 4.9 25.1 4.9 36.9 0C360.1 472.6 496 349.3 496 128c0-19.4-11.7-36.9-29.5-44.3zM256.1 446.3l-.1-381 175.9 73.3c-3.3 151.4-82.1 261.1-175.8 307.7z",
        },
        child: [],
      },
    ],
  })(t);
}
function oy(t) {
  return de({
    attr: { viewBox: "0 0 352 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z",
        },
        child: [],
      },
    ],
  })(t);
}
function K6(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M501.1 395.7L384 278.6c-23.1-23.1-57.6-27.6-85.4-13.9L192 158.1V96L64 0 0 64l96 128h62.1l106.6 106.6c-13.6 27.8-9.2 62.3 13.9 85.4l117.1 117.1c14.6 14.6 38.2 14.6 52.7 0l52.7-52.7c14.5-14.6 14.5-38.2 0-52.7zM331.7 225c28.3 0 54.9 11 74.9 31l19.4 19.4c15.8-6.9 30.8-16.5 43.8-29.5 37.1-37.1 49.7-89.3 37.9-136.7-2.2-9-13.5-12.1-20.1-5.5l-74.4 74.4-67.9-11.3L334 98.9l74.4-74.4c6.6-6.6 3.4-17.9-5.7-20.2-47.4-11.7-99.6.9-136.6 37.9-28.5 28.5-41.9 66.1-41.2 103.6l82.1 82.1c8.1-1.9 16.5-2.9 24.7-2.9zm-103.9 82l-56.7-56.7L18.7 402.8c-25 25-25 65.5 0 90.5s65.5 25 90.5 0l123.6-123.6c-7.6-19.9-9.9-41.6-5-62.7zM64 472c-13.2 0-24-10.8-24-24 0-13.3 10.7-24 24-24s24 10.7 24 24c0 13.2-10.7 24-24 24z",
        },
        child: [],
      },
    ],
  })(t);
}
function yf(t) {
  return de({
    attr: { viewBox: "0 0 640 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M621.3 237.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7H480V64c0-17.7-14.3-32-32-32H32C14.3 32 0 46.3 0 64v336c0 44.2 35.8 80 80 80 26.3 0 49.4-12.9 64-32.4 14.6 19.6 37.7 32.4 64 32.4 44.2 0 80-35.8 80-80 0-5.5-.6-10.8-1.6-16h163.2c-1.1 5.2-1.6 10.5-1.6 16 0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16H624c8.8 0 16-7.2 16-16v-85.5c0-17-6.7-33.2-18.7-45.2zM80 432c-17.6 0-32-14.4-32-32s14.4-32 32-32 32 14.4 32 32-14.4 32-32 32zm128 0c-17.6 0-32-14.4-32-32s14.4-32 32-32 32 14.4 32 32-14.4 32-32 32zm272-224h37.5c4.3 0 8.3 1.7 11.3 4.7l43.3 43.3H480v-48zm48 224c-17.6 0-32-14.4-32-32s14.4-32 32-32 32 14.4 32 32-14.4 32-32 32z",
        },
        child: [],
      },
    ],
  })(t);
}
function Z6(t) {
  return de({
    attr: { viewBox: "0 0 640 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M624 352h-16V243.9c0-12.7-5.1-24.9-14.1-33.9L494 110.1c-9-9-21.2-14.1-33.9-14.1H416V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h16c0 53 43 96 96 96s96-43 96-96h128c0 53 43 96 96 96s96-43 96-96h48c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16zM160 464c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm320 0c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm80-208H416V144h44.1l99.9 99.9V256z",
        },
        child: [],
      },
    ],
  })(t);
}
function Q6(t) {
  return de({
    attr: { viewBox: "0 0 496 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M248 8C111 8 0 119 0 256s111 248 248 248 248-111 248-248S385 8 248 8zm0 96c48.6 0 88 39.4 88 88s-39.4 88-88 88-88-39.4-88-88 39.4-88 88-88zm0 344c-58.7 0-111.3-26.6-146.5-68.2 18.8-35.4 55.6-59.8 98.5-59.8 2.4 0 4.8.4 7.1 1.1 13 4.2 26.6 6.9 40.9 6.9 14.3 0 28-2.7 40.9-6.9 2.3-.7 4.7-1.1 7.1-1.1 42.9 0 79.7 24.4 98.5 59.8C359.3 421.4 306.7 448 248 448z",
        },
        child: [],
      },
    ],
  })(t);
}
function W6(t) {
  return de({
    attr: { viewBox: "0 0 640 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M504 352H136.4c-4.4 0-8 3.6-8 8l-.1 48c0 4.4 3.6 8 8 8H504c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zm0 96H136.1c-4.4 0-8 3.6-8 8l-.1 48c0 4.4 3.6 8 8 8h368c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zm0-192H136.6c-4.4 0-8 3.6-8 8l-.1 48c0 4.4 3.6 8 8 8H504c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zm106.5-139L338.4 3.7a48.15 48.15 0 0 0-36.9 0L29.5 117C11.7 124.5 0 141.9 0 161.3V504c0 4.4 3.6 8 8 8h80c4.4 0 8-3.6 8-8V256c0-17.6 14.6-32 32.6-32h382.8c18 0 32.6 14.4 32.6 32v248c0 4.4 3.6 8 8 8h80c4.4 0 8-3.6 8-8V161.3c0-19.4-11.7-36.8-29.5-44.3z",
        },
        child: [],
      },
    ],
  })(t);
}
const Ig = (t, i, s, r) => {
    t.style.transition = `${i} ${s}ms ${r}`;
  },
  Mn = (t, i, s) => Math.min(Math.max(t, i), s);
let $6 = class {
  constructor(i, s) {
    ((this.glareAngle = 0),
      (this.glareOpacity = 0),
      (this.calculateGlareSize = (d) => {
        const { width: m, height: p } = d,
          g = Math.sqrt(m ** 2 + p ** 2);
        return { width: g, height: g };
      }),
      (this.setSize = (d) => {
        const m = this.calculateGlareSize(d);
        ((this.glareEl.style.width = `${m.width}px`),
          (this.glareEl.style.height = `${m.height}px`));
      }),
      (this.update = (d, m, p, g) => {
        (this.updateAngle(d, m.glareReverse), this.updateOpacity(d, m, p, g));
      }),
      (this.updateAngle = (d, m) => {
        const { xPercentage: p, yPercentage: g } = d,
          v = 180 / Math.PI,
          y = p ? Math.atan2(g, -p) * v : 0;
        this.glareAngle = y - (m ? 180 : 0);
      }),
      (this.updateOpacity = (d, m, p, g) => {
        const { xPercentage: v, yPercentage: y } = d,
          { glarePosition: b, glareReverse: T, glareMaxOpacity: S } = m,
          C = p ? -1 : 1,
          O = g ? -1 : 1,
          M = T ? -1 : 1;
        let D = 0;
        switch (b) {
          case "top":
            D = -v * C * M;
            break;
          case "right":
            D = y * O * M;
            break;
          case "bottom":
          case void 0:
            D = v * C * M;
            break;
          case "left":
            D = -y * O * M;
            break;
          case "all":
            D = Math.hypot(v, y);
        }
        const R = Mn(D, 0, 100);
        this.glareOpacity = (R * S) / 100;
      }),
      (this.render = (d) => {
        const { glareColor: m } = d;
        ((this.glareEl.style.transform = `rotate(${this.glareAngle}deg) translate(-50%, -50%)`),
          (this.glareEl.style.opacity = this.glareOpacity.toString()),
          (this.glareEl.style.background = `linear-gradient(0deg, rgba(255,255,255,0) 0%, ${m} 100%)`));
      }),
      (this.glareWrapperEl = document.createElement("div")),
      (this.glareEl = document.createElement("div")),
      this.glareWrapperEl.appendChild(this.glareEl),
      (this.glareWrapperEl.className = "glare-wrapper"),
      (this.glareEl.className = "glare"));
    const r = {
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        borderRadius: s,
        WebkitMaskImage: "-webkit-radial-gradient(white, black)",
        pointerEvents: "none",
      },
      o = this.calculateGlareSize(i),
      c = {
        position: "absolute",
        top: "50%",
        left: "50%",
        transformOrigin: "0% 0%",
        pointerEvents: "none",
        width: `${o.width}px`,
        height: `${o.height}px`,
      };
    (Object.assign(this.glareWrapperEl.style, r),
      Object.assign(this.glareEl.style, c));
  }
};
class J6 {
  constructor() {
    ((this.glareAngle = 0),
      (this.glareOpacity = 0),
      (this.tiltAngleX = 0),
      (this.tiltAngleY = 0),
      (this.tiltAngleXPercentage = 0),
      (this.tiltAngleYPercentage = 0),
      (this.update = (i, s) => {
        (this.updateTilt(i, s),
          this.updateTiltManualInput(i, s),
          this.updateTiltReverse(s),
          this.updateTiltLimits(s));
      }),
      (this.updateTilt = (i, s) => {
        const { xPercentage: r, yPercentage: o } = i,
          { tiltMaxAngleX: c, tiltMaxAngleY: d } = s;
        ((this.tiltAngleX = (r * c) / 100),
          (this.tiltAngleY = ((o * d) / 100) * -1));
      }),
      (this.updateTiltManualInput = (i, s) => {
        const {
          tiltAngleXManual: r,
          tiltAngleYManual: o,
          tiltMaxAngleX: c,
          tiltMaxAngleY: d,
        } = s;
        (r !== null || o !== null) &&
          ((this.tiltAngleX = r !== null ? r : 0),
          (this.tiltAngleY = o !== null ? o : 0),
          (i.xPercentage = (100 * this.tiltAngleX) / c),
          (i.yPercentage = (100 * this.tiltAngleY) / d));
      }),
      (this.updateTiltReverse = (i) => {
        const s = i.tiltReverse ? -1 : 1;
        ((this.tiltAngleX = s * this.tiltAngleX),
          (this.tiltAngleY = s * this.tiltAngleY));
      }),
      (this.updateTiltLimits = (i) => {
        const { tiltAxis: s } = i;
        ((this.tiltAngleX = Mn(this.tiltAngleX, -90, 90)),
          (this.tiltAngleY = Mn(this.tiltAngleY, -90, 90)),
          s &&
            ((this.tiltAngleX = s === "x" ? this.tiltAngleX : 0),
            (this.tiltAngleY = s === "y" ? this.tiltAngleY : 0)));
      }),
      (this.updateTiltAnglesPercentage = (i) => {
        const { tiltMaxAngleX: s, tiltMaxAngleY: r } = i;
        ((this.tiltAngleXPercentage = (this.tiltAngleX / s) * 100),
          (this.tiltAngleYPercentage = (this.tiltAngleY / r) * 100));
      }),
      (this.render = (i) => {
        i.style.transform += `rotateX(${this.tiltAngleX}deg) rotateY(${this.tiltAngleY}deg) `;
      }));
  }
}
const eT = {
  scale: 1,
  perspective: 1e3,
  flipVertically: !1,
  flipHorizontally: !1,
  reset: !0,
  transitionEasing: "cubic-bezier(.03,.98,.52,.99)",
  transitionSpeed: 400,
  trackOnWindow: !1,
  gyroscope: !1,
  tiltEnable: !0,
  tiltReverse: !1,
  tiltAngleXInitial: 0,
  tiltAngleYInitial: 0,
  tiltMaxAngleX: 20,
  tiltMaxAngleY: 20,
  tiltAxis: void 0,
  tiltAngleXManual: null,
  tiltAngleYManual: null,
  glareEnable: !1,
  glareMaxOpacity: 0.7,
  glareColor: "#ffffff",
  glarePosition: "bottom",
  glareReverse: !1,
  glareBorderRadius: "0",
};
class cy extends A.PureComponent {
  constructor() {
    (super(...arguments),
      (this.wrapperEl = {
        node: null,
        size: { width: 0, height: 0, left: 0, top: 0 },
        clientPosition: { x: null, y: null, xPercentage: 0, yPercentage: 0 },
        updateAnimationId: null,
        scale: 1,
      }),
      (this.tilt = null),
      (this.glare = null),
      (this.addDeviceOrientationEventListener = async () => {
        if (!window.DeviceOrientationEvent) return;
        const i = DeviceOrientationEvent.requestPermission;
        typeof i == "function"
          ? (await i()) === "granted" &&
            window.addEventListener("deviceorientation", this.onMove)
          : window.addEventListener("deviceorientation", this.onMove);
      }),
      (this.setSize = () => {
        (this.setWrapperElSize(),
          this.glare && this.glare.setSize(this.wrapperEl.size));
      }),
      (this.mainLoop = (i) => {
        (this.wrapperEl.updateAnimationId !== null &&
          cancelAnimationFrame(this.wrapperEl.updateAnimationId),
          this.processInput(i),
          this.update(i.type),
          (this.wrapperEl.updateAnimationId = requestAnimationFrame(
            this.renderFrame,
          )));
      }),
      (this.onEnter = (i) => {
        const { onEnter: s } = this.props;
        (this.setSize(),
          (this.wrapperEl.node.style.willChange = "transform"),
          this.setTransitions(),
          s && s({ event: i }));
      }),
      (this.onMove = (i) => {
        (this.mainLoop(i), this.emitOnMove(i));
      }),
      (this.onLeave = (i) => {
        const { onLeave: s } = this.props;
        if ((this.setTransitions(), s && s({ event: i }), this.props.reset)) {
          const r = new CustomEvent("autoreset");
          this.onMove(r);
        }
      }),
      (this.processInput = (i) => {
        const { scale: s } = this.props;
        switch (i.type) {
          case "mousemove":
            ((this.wrapperEl.clientPosition.x = i.pageX),
              (this.wrapperEl.clientPosition.y = i.pageY),
              (this.wrapperEl.scale = s));
            break;
          case "touchmove":
            ((this.wrapperEl.clientPosition.x = i.touches[0].pageX),
              (this.wrapperEl.clientPosition.y = i.touches[0].pageY),
              (this.wrapperEl.scale = s));
            break;
          case "deviceorientation":
            (this.processInputDeviceOrientation(i), (this.wrapperEl.scale = s));
            break;
          case "autoreset": {
            const {
                tiltAngleXInitial: r,
                tiltAngleYInitial: o,
                tiltMaxAngleX: c,
                tiltMaxAngleY: d,
              } = this.props,
              m = (o / d) * 100;
            ((this.wrapperEl.clientPosition.xPercentage = Mn(
              (r / c) * 100,
              -100,
              100,
            )),
              (this.wrapperEl.clientPosition.yPercentage = Mn(m, -100, 100)),
              (this.wrapperEl.scale = 1));
            break;
          }
        }
      }),
      (this.processInputDeviceOrientation = (i) => {
        if (!i.gamma || !i.beta || !this.props.gyroscope) return;
        const { tiltMaxAngleX: s, tiltMaxAngleY: r } = this.props,
          o = i.gamma;
        ((this.wrapperEl.clientPosition.xPercentage = (i.beta / s) * 100),
          (this.wrapperEl.clientPosition.yPercentage = (o / r) * 100),
          (this.wrapperEl.clientPosition.xPercentage = Mn(
            this.wrapperEl.clientPosition.xPercentage,
            -100,
            100,
          )),
          (this.wrapperEl.clientPosition.yPercentage = Mn(
            this.wrapperEl.clientPosition.yPercentage,
            -100,
            100,
          )));
      }),
      (this.update = (i) => {
        const {
          tiltEnable: s,
          flipVertically: r,
          flipHorizontally: o,
        } = this.props;
        (i !== "autoreset" &&
          i !== "deviceorientation" &&
          i !== "propChange" &&
          this.updateClientInput(),
          s && this.tilt.update(this.wrapperEl.clientPosition, this.props),
          this.updateFlip(),
          this.tilt.updateTiltAnglesPercentage(this.props),
          this.glare &&
            this.glare.update(this.wrapperEl.clientPosition, this.props, r, o));
      }),
      (this.updateClientInput = () => {
        const { trackOnWindow: i } = this.props;
        let s, r;
        if (i) {
          const { x: o, y: c } = this.wrapperEl.clientPosition;
          ((s = (c / window.innerHeight) * 200 - 100),
            (r = (o / window.innerWidth) * 200 - 100));
        } else {
          const {
            size: { width: o, height: c, left: d, top: m },
            clientPosition: { x: p, y: g },
          } = this.wrapperEl;
          ((s = ((g - m) / c) * 200 - 100), (r = ((p - d) / o) * 200 - 100));
        }
        ((this.wrapperEl.clientPosition.xPercentage = Mn(s, -100, 100)),
          (this.wrapperEl.clientPosition.yPercentage = Mn(r, -100, 100)));
      }),
      (this.updateFlip = () => {
        const { flipVertically: i, flipHorizontally: s } = this.props;
        (i && ((this.tilt.tiltAngleX += 180), (this.tilt.tiltAngleY *= -1)),
          s && (this.tilt.tiltAngleY += 180));
      }),
      (this.renderFrame = () => {
        (this.resetWrapperElTransform(),
          this.renderPerspective(),
          this.tilt.render(this.wrapperEl.node),
          this.renderScale(),
          this.glare && this.glare.render(this.props));
      }));
  }
  componentDidMount() {
    if (
      ((this.tilt = new J6()),
      this.initGlare(),
      this.setSize(),
      this.addEventListeners(),
      typeof CustomEvent > "u")
    )
      return;
    const i = new CustomEvent("autoreset");
    this.mainLoop(i);
    const s = new CustomEvent("initial");
    this.emitOnMove(s);
  }
  componentWillUnmount() {
    (this.wrapperEl.updateAnimationId !== null &&
      cancelAnimationFrame(this.wrapperEl.updateAnimationId),
      this.removeEventListeners());
  }
  componentDidUpdate() {
    const i = new CustomEvent("propChange");
    (this.mainLoop(i), this.emitOnMove(i));
  }
  addEventListeners() {
    const { trackOnWindow: i, gyroscope: s } = this.props;
    (window.addEventListener("resize", this.setSize),
      i &&
        (window.addEventListener("mouseenter", this.onEnter),
        window.addEventListener("mousemove", this.onMove),
        window.addEventListener("mouseout", this.onLeave),
        window.addEventListener("touchstart", this.onEnter),
        window.addEventListener("touchmove", this.onMove),
        window.addEventListener("touchend", this.onLeave)),
      s && this.addDeviceOrientationEventListener());
  }
  removeEventListeners() {
    const { trackOnWindow: i, gyroscope: s } = this.props;
    (window.removeEventListener("resize", this.setSize),
      i &&
        (window.removeEventListener("mouseenter", this.onEnter),
        window.removeEventListener("mousemove", this.onMove),
        window.removeEventListener("mouseout", this.onLeave),
        window.removeEventListener("touchstart", this.onEnter),
        window.removeEventListener("touchmove", this.onMove),
        window.removeEventListener("touchend", this.onLeave)),
      s &&
        window.DeviceOrientationEvent &&
        window.removeEventListener("deviceorientation", this.onMove));
  }
  setWrapperElSize() {
    const i = this.wrapperEl.node.getBoundingClientRect();
    ((this.wrapperEl.size.width = this.wrapperEl.node.offsetWidth),
      (this.wrapperEl.size.height = this.wrapperEl.node.offsetHeight),
      (this.wrapperEl.size.left = i.left + window.scrollX),
      (this.wrapperEl.size.top = i.top + window.scrollY));
  }
  initGlare() {
    const { glareEnable: i, glareBorderRadius: s } = this.props;
    i &&
      ((this.glare = new $6(this.wrapperEl.size, s)),
      this.wrapperEl.node.appendChild(this.glare.glareWrapperEl));
  }
  emitOnMove(i) {
    const { onMove: s } = this.props;
    if (!s) return;
    let r = 0,
      o = 0;
    (this.glare && ((r = this.glare.glareAngle), (o = this.glare.glareOpacity)),
      s({
        tiltAngleX: this.tilt.tiltAngleX,
        tiltAngleY: this.tilt.tiltAngleY,
        tiltAngleXPercentage: this.tilt.tiltAngleXPercentage,
        tiltAngleYPercentage: this.tilt.tiltAngleYPercentage,
        glareAngle: r,
        glareOpacity: o,
        event: i,
      }));
  }
  resetWrapperElTransform() {
    this.wrapperEl.node.style.transform = "";
  }
  renderPerspective() {
    const { perspective: i } = this.props;
    this.wrapperEl.node.style.transform += `perspective(${i}px) `;
  }
  renderScale() {
    const { scale: i } = this.wrapperEl;
    this.wrapperEl.node.style.transform += `scale3d(${i},${i},${i})`;
  }
  setTransitions() {
    const { transitionSpeed: i, transitionEasing: s } = this.props;
    (Ig(this.wrapperEl.node, "all", i, s),
      this.glare && Ig(this.glare.glareEl, "opacity", i, s));
  }
  render() {
    const { children: i, className: s, style: r } = this.props;
    return h.jsx("div", {
      ref: (o) => {
        this.wrapperEl.node = o;
      },
      onMouseEnter: this.onEnter,
      onMouseMove: this.onMove,
      onMouseLeave: this.onLeave,
      onTouchStart: this.onEnter,
      onTouchMove: this.onMove,
      onTouchEnd: this.onLeave,
      className: s,
      style: r,
      children: i,
    });
  }
}
cy.defaultProps = eT;
const uy = "https://www.gkpackers.in/assets/h1-Cz_GT4R2.jpg",
  tT = () =>
    h.jsxs("section", {
      className:
        "relative bg-[#F9F9F9] text-black py-16 px-6 md:px-12 font-[Poppins] overflow-hidden",
      children: [
        h.jsx("div", {
          className:
            "absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-gradient-to-tr from-[#C0C0C0] to-red-600 opacity-20 rounded-full blur-2xl z-0",
        }),
        h.jsx("div", {
          className:
            "absolute bottom-[-80px] right-[-80px] w-[250px] h-[250px] bg-gradient-to-br from-white to-red-600 opacity-20 rounded-full blur-2xl z-0",
        }),
        h.jsxs("div", {
          className:
            "relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center",
          children: [
            h.jsxs(oe.div, {
              initial: { opacity: 0, x: -60 },
              animate: { opacity: 1, x: 0 },
              transition: { duration: 0.8 },
              children: [
                h.jsx("p", {
                  className:
                    "text-black uppercase text-sm tracking-widest mb-2",
                  children: "Who We Are",
                }),
                h.jsxs("h1", {
                  className:
                    "text-5xl md:text-5xl font-extrabold leading-tight",
                  children: [
                    "Gurukripa ",
                    h.jsx("span", {
                      className: "text-[#C62828]",
                      children: "Relocation ",
                    }),
                    h.jsx("span", {
                      className: "text-[#C62828]",
                      children: "  Packer & Movers",
                    }),
                  ],
                }),
                h.jsx("p", {
                  className: "text-gray-700 mt-6 text-lg ",
                  children:
                    "Gurukripa Relocation Packers and Movers India is a leading Packers and Movers in Indore that has proved their strong presence across the country. With decades of experience in the moving industry, we offer reliable and professional packing and relocation services. Our trained and dedicated team ensures safe packing, careful handling, and timely delivery of every item based on its material and nature.",
                }),
                h.jsxs("div", {
                  className:
                    "mt-6 flex flex-col sm:flex-row sm:items-center gap-6",
                  children: [
                    h.jsx(Ie, {
                      to: "/contact",
                      children: h.jsx("button", {
                        className:
                          "bg-[#C62828] hover:bg-[#98131f] transition px-6 py-3 rounded-full font-semibold text-white shadow-md",
                        children: "Get In Touch",
                      }),
                    }),
                    h.jsxs("div", {
                      className: "flex gap-4 text-lg text-gray-600",
                      children: [
                        h.jsx("a", {
                          href: "#",
                          className: "hover:text-[#3CB371] transition",
                          children: h.jsx(sy, {}),
                        }),
                        h.jsx("a", {
                          href: "#",
                          className: "hover:text-[#C62828] transition",
                          children: h.jsx(ry, {}),
                        }),
                        h.jsx("a", {
                          href: "#",
                          className: "hover:text-blue-500 transition",
                          children: h.jsx(D6, {}),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            h.jsx(cy, {
              tiltMaxAngleX: 6,
              tiltMaxAngleY: 6,
              glareEnable: !1,
              children: h.jsxs(oe.div, {
                initial: { opacity: 0, x: 60 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 0.8 },
                className:
                  "w-full max-w-[500px] h-[420px] mx-auto group relative",
                children: [
                  h.jsx("img", {
                    src: uy,
                    alt: "Gurukripa Relocation",
                    className:
                      "w-full h-full object-cover rounded-xl border-4 border-gray-300 shadow-xl group-hover:scale-105 transition duration-500",
                  }),
                  h.jsx("div", {
                    className:
                      "absolute inset-0 bg-gradient-to-t from-[#3CB371] via-transparent to-[#C62828] opacity-10 rounded-xl pointer-events-none",
                  }),
                ],
              }),
            }),
          ],
        }),
        h.jsxs("div", {
          className: "relative z-10 mt-20 text-center max-w-4xl mx-auto",
          children: [
            h.jsx("h3", {
              className: "text-[#C62828] tracking-widest text-sm mb-3",
              children: "Our Commitment",
            }),
            h.jsx("p", {
              className: "text-gray-800 text-lg",
              children:
                "Whether moving within the city or across borders, we treat your belongings with utmost care. Trust Gurukripa Relocation Packers and Movers to turn relocation into a stress-free experience.",
            }),
            h.jsx(Ie, {
              to: "/contact",
              children: h.jsx("button", {
                className:
                  "mt-6 px-6 py-2 bg-[#C62828] text-white font-semibold rounded-full hover:bg-[#f58787] transition",
                children: "Contact Us",
              }),
            }),
            h.jsxs("div", {
              className:
                "mt-10 flex flex-wrap justify-center gap-3 text-sm text-gray-600 font-medium",
              children: [
                h.jsx("span", {
                  className: "bg-white px-3 py-1 rounded-full shadow border",
                  children: "Packers And Movers Indore",
                }),
                h.jsx("span", {
                  className: "bg-white px-3 py-1 rounded-full shadow border",
                  children: "Movers And Packers Indore",
                }),
                h.jsx("span", {
                  className: "bg-white px-3 py-1 rounded-full shadow border",
                  children: "Shifting Service Indore",
                }),
                h.jsx("span", {
                  className: "bg-white px-3 py-1 rounded-full shadow border",
                  children: "Relocation Service Indore",
                }),
                h.jsx("span", {
                  className: "bg-white px-3 py-1 rounded-full shadow border",
                  children: "Loading Unloading Service Indore",
                }),
                h.jsx("span", {
                  className: "bg-white px-3 py-1 rounded-full shadow border",
                  children: "Packaging Unpackaging Service Indore",
                }),
                h.jsx("span", {
                  className: "bg-white px-3 py-1 rounded-full shadow border",
                  children: "Transport Service Indore",
                }),
              ],
            }),
          ],
        }),
      ],
    });
function Xg(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "rect",
        attr: { x: "2", y: "7", width: "20", height: "14", rx: "2", ry: "2" },
        child: [],
      },
      {
        tag: "path",
        attr: { d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" },
        child: [],
      },
    ],
  })(t);
}
function Fg(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [{ tag: "polyline", attr: { points: "6 9 12 15 18 9" }, child: [] }],
  })(t);
}
function nT(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: { d: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" },
        child: [],
      },
      { tag: "polyline", attr: { points: "9 22 9 12 15 12 15 22" }, child: [] },
    ],
  })(t);
}
function iT(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "rect",
        attr: { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" },
        child: [],
      },
      { tag: "circle", attr: { cx: "8.5", cy: "8.5", r: "1.5" }, child: [] },
      { tag: "polyline", attr: { points: "21 15 16 10 5 21" }, child: [] },
    ],
  })(t);
}
function aT(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      { tag: "circle", attr: { cx: "12", cy: "12", r: "10" }, child: [] },
      {
        tag: "line",
        attr: { x1: "12", y1: "16", x2: "12", y2: "12" },
        child: [],
      },
      {
        tag: "line",
        attr: { x1: "12", y1: "8", x2: "12.01", y2: "8" },
        child: [],
      },
    ],
  })(t);
}
function Cl(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z",
        },
        child: [],
      },
      { tag: "polyline", attr: { points: "22,6 12,13 2,6" }, child: [] },
    ],
  })(t);
}
function sT(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "line",
        attr: { x1: "3", y1: "12", x2: "21", y2: "12" },
        child: [],
      },
      { tag: "line", attr: { x1: "3", y1: "6", x2: "21", y2: "6" }, child: [] },
      {
        tag: "line",
        attr: { x1: "3", y1: "18", x2: "21", y2: "18" },
        child: [],
      },
    ],
  })(t);
}
function rT(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94m-1 7.98v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        },
        child: [],
      },
    ],
  })(t);
}
function Kg(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        },
        child: [],
      },
    ],
  })(t);
}
function lT(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" },
        child: [],
      },
    ],
  })(t);
}
function oT(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "rect",
        attr: { x: "1", y: "3", width: "15", height: "13" },
        child: [],
      },
      {
        tag: "polygon",
        attr: { points: "16 8 20 8 23 11 23 16 16 16 16 8" },
        child: [],
      },
      { tag: "circle", attr: { cx: "5.5", cy: "18.5", r: "2.5" }, child: [] },
      { tag: "circle", attr: { cx: "18.5", cy: "18.5", r: "2.5" }, child: [] },
    ],
  })(t);
}
function cT(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: { d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" },
        child: [],
      },
      { tag: "circle", attr: { cx: "8.5", cy: "7", r: "4" }, child: [] },
      { tag: "polyline", attr: { points: "17 11 19 13 23 9" }, child: [] },
    ],
  })(t);
}
function uT(t) {
  return de({
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "line",
        attr: { x1: "18", y1: "6", x2: "6", y2: "18" },
        child: [],
      },
      {
        tag: "line",
        attr: { x1: "6", y1: "6", x2: "18", y2: "18" },
        child: [],
      },
    ],
  })(t);
}
const dT = "https://www.gkpackers.in/assets/bgw-CeQjsJ-i.jpg";
function fT() {
  return h.jsxs("section", {
    className:
      "relative w-full py-20 px-4 md:px-12 font-[Poppins] text-[#1B2A41]",
    children: [
      h.jsx("div", {
        className: "absolute inset-0 z-0 bg-cover bg-center opacity-30",
        style: { backgroundImage: `url(${dT})` },
      }),
      h.jsxs("div", {
        className: "relative z-10 max-w-6xl mx-auto",
        children: [
          h.jsxs("div", {
            className: "text-center mb-10",
            children: [
              h.jsx("h3", {
                className:
                  "text-sm uppercase tracking-widest text-[#C62828] font-semibold mb-2",
                children: "Why People Trust Us",
              }),
              h.jsxs("h2", {
                className: "text-3xl md:text-4xl font-bold leading-tight",
                children: [
                  "Why ",
                  h.jsx("span", {
                    className: "text-[#C62828]",
                    children: "Gurukirpa Relocation",
                  }),
                  " is the Right Choice",
                ],
              }),
              h.jsx("p", {
                className:
                  "text-gray-600 mt-4 max-w-2xl mx-auto text-sm sm:text-base",
                children:
                  "“From the first box to the final destination, we move your world with care.”",
              }),
            ],
          }),
          h.jsxs("div", {
            className:
              "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10",
            children: [
              [
                {
                  icon: h.jsx(cT, {}),
                  title: "Verified & Trained Staff",
                  desc: "Our movers are background-checked, experienced, and trained to handle goods with utmost care.",
                },
                {
                  icon: h.jsx(lT, {}),
                  title: "Safety & Insurance",
                  desc: "Your belongings are packed securely with multilayer materials. Insurance available on request.",
                },
                {
                  icon: h.jsx(oT, {}),
                  title: "1000+ Successful Moves",
                  desc: "We've helped relocate families & businesses across India with speed and precision.",
                },
              ].map((t, i) =>
                h.jsxs(
                  "div",
                  {
                    className:
                      "bg-white border border-[#E5E5E5] rounded-xl p-6 shadow hover:shadow-md transition-all",
                    children: [
                      h.jsx("div", {
                        className: "text-2xl mb-4 text-[#C62828]",
                        children: t.icon,
                      }),
                      h.jsx("h4", {
                        className: "text-lg font-semibold mb-2",
                        children: t.title,
                      }),
                      h.jsx("p", {
                        className: "text-sm text-gray-600",
                        children: t.desc,
                      }),
                    ],
                  },
                  i,
                ),
              ),
              h.jsxs("div", {
                className:
                  "md:col-span-2 lg:col-span-3 bg-[#C62828] text-white p-6 rounded-xl shadow-lg flex flex-col md:flex-row justify-between items-start md:items-center",
                children: [
                  h.jsxs("div", {
                    children: [
                      h.jsx("h4", {
                        className: "text-xl font-semibold mb-2",
                        children: "Punctual & Flexible Scheduling",
                      }),
                      h.jsx("p", {
                        className: "text-sm text-white/90 max-w-2xl",
                        children:
                          "We value your time. Whether it's early morning, weekends, or holidays — we adapt to your availability.",
                      }),
                    ],
                  }),
                  h.jsx(Ie, {
                    to: "/contact",
                    children: h.jsx("button", {
                      className:
                        "mt-4 md:mt-0 bg-white text-[#C62828] font-semibold px-6 py-2 rounded-full text-sm hover:bg-[#f8f8f8] transition-all",
                      children: "Book Free Survey →",
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const dy = "https://www.gkpackers.in/assets/packing-tXPpcgHf.jpg",
  hT = "https://www.gkpackers.in/assets/moving-DromIw6F.jpg",
  mT = "https://www.gkpackers.in/assets/car-Bbui4gi3.jpg",
  pT = "https://www.gkpackers.in/assets/shifting-CxfXy6lU.jpg",
  _s = "https://www.gkpackers.in/assets/relocation-DHM6tGTt.jpg",
  gT = "https://www.gkpackers.in/assets/bg-D59A_aPR.jpg",
  vT = [
    {
      icon: h.jsx(k6, { className: "text-4xl text-[#C62828]" }),
      title: "Packaging Services",
      description:
        "Provider of a wide range of services which include Corrugated Box Packing Services and Transport Packaging Services.",
      imgSrc: dy,
    },
    {
      icon: h.jsx(yf, { className: "text-4xl text-[#C62828]" }),
      title: "Project Cargo Service",
      description:
        "We are a leading Service Provider of Logistic Cargo Service from Indore, India.",
      imgSrc: hT,
    },
    {
      icon: h.jsx(Y6, { className: "text-4xl text-[#C62828]" }),
      title: "Transportation Services",
      description:
        "Pioneers in the industry, we offer Household Item Transportation Services, Bike Transport Service, Packaging Moving Transport Services, Car Transportation Services and Goods Transport Services from India.",
      imgSrc: mT,
    },
    {
      icon: h.jsx(U6, { className: "text-4xl text-[#C62828]" }),
      title: "Local Shifting Services",
      description:
        "Our service range includes a wide range of Local Shifting Services.",
      imgSrc: pT,
    },
    {
      icon: h.jsx(Vs, { className: "text-4xl text-[#C62828]" }),
      title: "Relocation Services",
      description:
        "Our range of services include International Relocation Services, Domestic Relocation Service, Door To Door Relocation Services, Commercial Relocation Service and Office Relocation Services",
      imgSrc: _s,
    },
    {
      icon: h.jsx(Vs, { className: "text-4xl text-[#C62828]" }),
      title: "Loading Service",
      description:
        "Loading Service Provider of Goods Loading Service and Loading Unloading Services from Indore.",
      imgSrc: _s,
    },
    {
      icon: h.jsx(Vs, { className: "text-4xl text-[#C62828]" }),
      title: "Risk Management Services",
      description:
        "Pioneers in the industry, we offer Risk Protection Coverage from India.",
      imgSrc: _s,
    },
    {
      icon: h.jsx(Vs, { className: "text-4xl text-[#C62828]" }),
      title: "Goods Warehousing Service",
      description:
        "Prominent & Leading Service Provider from Indore, we offer Goods Warehousing Service. Goods Warehousing Service",
      imgSrc: _s,
    },
  ];
function yT() {
  return h.jsxs("section", {
    className:
      "relative py-20 text-center text-white bg-fixed bg-cover bg-center bg-no-repeat",
    style: { backgroundImage: `url(${gT})` },
    children: [
      h.jsx("div", { className: "absolute inset-0  z-0" }),
      h.jsxs("div", {
        className: "relative z-10 px-4 max-w-6xl mx-auto",
        children: [
          h.jsx("h2", {
            className:
              "uppercase tracking-wider text-sm font-semibold text-[#C62828]",
            children: "Premium Moving with Heart",
          }),
          h.jsx("h3", {
            className: "text-3xl sm:text-4xl font-bold text-black mt-3",
            children: h.jsx("span", {
              className: "text-[#C62828]",
              children: "Gurukripa Packers & Movers",
            }),
          }),
          h.jsx("p", {
            className:
              "text-gray-800 max-w-3xl mx-auto mt-4 mb-10 text-sm sm:text-base",
            children:
              "Gurukripa Packers & Movers offers expert relocation solutions tailored to your needs. From packing to delivery, we ensure safety, speed, and satisfaction every step of the way.",
          }),
          h.jsx("div", {
            className: "flex flex-wrap justify-center gap-6",
            children: vT.map((t, i) =>
              h.jsxs(
                oe.div,
                {
                  initial: { opacity: 0, y: 50 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0 },
                  transition: { duration: 0.5, delay: i * 0.2 },
                  className:
                    "bg-white text-black shadow-md rounded-xl p-5 w-80 flex flex-col items-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                  children: [
                    h.jsx("img", {
                      src: t.imgSrc,
                      alt: t.title,
                      className:
                        "w-full relative  h-44 object-cover rounded-lg mb-4",
                    }),
                    t.icon,
                    h.jsx("h4", {
                      className:
                        "text-lg font-bold text-[#1B2A41] mt-3 uppercase",
                      children: t.title,
                    }),
                    h.jsx("p", {
                      className: "text-sm text-gray-600 mt-1",
                      children: t.description,
                    }),
                  ],
                },
                i,
              ),
            ),
          }),
          h.jsxs("p", {
            className: "mt-10 text-gray-700 text-sm sm:text-base",
            children: [
              "Ready to shift smoothly with zero stress?",
              " ",
              h.jsx(Ie, {
                to: "/contact",
                className:
                  "text-[#C62828] cursor-pointer underline hover:text-[#2e9a64] transition",
                children: "Book Your Move Now",
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const Ci = [
    { label: "Years of Experience", value: 25, suffix: "+" },
    { label: "Projects Completed", value: 3200, suffix: "+" },
    { label: "Happy Clients", value: 2950, suffix: "+" },
    { label: "Cities Served", value: 85, suffix: "+" },
  ],
  xT = [
    "ISO Certified",
    "IBA Certified",
    "24/7 Customer Support",
    "100+ Skilled Employees",
  ],
  bT = () => {
    const [t, i] = A.useState(Ci.map(() => 0));
    return (
      A.useEffect(() => {
        const o = Ci.map((d) => d.value / 100),
          c = setInterval(() => {
            i((d) => {
              const next = d.map((m, p) => {
                if (m < Ci[p].value) {
                  const g = m + o[p];
                  return g > Ci[p].value ? Ci[p].value : g;
                }
                return m;
              });
              next.every((m, p) => m >= Ci[p].value) && clearInterval(c);
              return next;
            });
          }, 20);
        return () => clearInterval(c);
      }, []),
      h.jsxs("section", {
        className:
          "relative w-full py-14 px-6 bg-[#F9F9F9] text-black overflow-hidden",
        children: [
          h.jsx("svg", {
            className:
              "absolute -top-20 -left-20 w-[300px] h-[300px] animate-pulse opacity-10",
            viewBox: "0 0 200 200",
            xmlns: "http://www.w3.org/2000/svg",
            children: h.jsx("circle", {
              cx: "100",
              cy: "100",
              r: "90",
              stroke: "#C62828",
              strokeWidth: "8",
              fill: "none",
            }),
          }),
          h.jsx("svg", {
            className:
              "absolute bottom-[-80px] right-[-80px] w-[250px] h-[250px] animate-pulse opacity-10",
            viewBox: "0 0 200 200",
            xmlns: "http://www.w3.org/2000/svg",
            children: h.jsx("circle", {
              cx: "100",
              cy: "100",
              r: "80",
              stroke: "#C62828",
              strokeWidth: "6",
              fill: "none",
            }),
          }),
          h.jsxs("div", {
            className: "relative z-10 max-w-7xl mx-auto text-center",
            children: [
              h.jsxs("div", {
                className: "mb-16",
                children: [
                  h.jsx("h2", {
                    className:
                      "text-sm uppercase font-semibold tracking-widest text-[#C62828] mb-2",
                    children: "Gurukripa Relocation",
                  }),
                  h.jsxs("h1", {
                    className:
                      "text-4xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight",
                    children: [
                      "Relocation That Feels ",
                      h.jsx("span", {
                        className: "text-[#C62828]",
                        children: "Effortless",
                      }),
                    ],
                  }),
                  h.jsx("p", {
                    className:
                      "text-lg md:text-xl text-gray-600 max-w-2xl mx-auto",
                    children:
                      "Trusted by families and businesses since 1999. We move your world with care, speed, and professionalism.",
                  }),
                ],
              }),
              h.jsx("div", {
                className: "grid grid-cols-2 md:grid-cols-4 gap-10 mb-16",
                children: Ci.map(({ label: s, suffix: r }, o) =>
                  h.jsxs(
                    "div",
                    {
                      className: "flex flex-col items-center",
                      children: [
                        h.jsxs("span", {
                          className:
                            "text-4xl md:text-5xl font-extrabold text-[#C62828] drop-shadow-sm",
                          children: [Math.floor(t[o]), r],
                        }),
                        h.jsx("p", {
                          className:
                            "mt-2 text-base md:text-lg text-gray-700 font-medium",
                          children: s,
                        }),
                      ],
                    },
                    s,
                  ),
                ),
              }),
              h.jsx("div", {
                className:
                  "grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-5xl mx-auto",
                children: xT.map((s, r) =>
                  h.jsx(
                    "div",
                    {
                      className:
                        "border border-[#C62828] text-[#C62828] bg-white font-semibold py-3 px-4 rounded-xl shadow hover:shadow-md text-sm md:text-base transition",
                      children: s,
                    },
                    r,
                  ),
                ),
              }),
            ],
          }),
        ],
      })
    );
  };
function wT(t) {
  return de({
    attr: {
      fill: "none",
      viewBox: "0 0 24 24",
      strokeWidth: "2",
      stroke: "currentColor",
      "aria-hidden": "true",
    },
    child: [
      {
        tag: "path",
        attr: {
          strokeLinecap: "round",
          strokeLinejoin: "round",
          d: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          strokeLinecap: "round",
          strokeLinejoin: "round",
          d: "M15 11a3 3 0 11-6 0 3 3 0 016 0z",
        },
        child: [],
      },
    ],
  })(t);
}
function ST(t) {
  return de({
    attr: {
      fill: "none",
      viewBox: "0 0 24 24",
      strokeWidth: "2",
      stroke: "currentColor",
      "aria-hidden": "true",
    },
    child: [
      {
        tag: "path",
        attr: {
          strokeLinecap: "round",
          strokeLinejoin: "round",
          d: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
        },
        child: [],
      },
    ],
  })(t);
}
const Zg = [
  "Packers And Movers Barwani",
  "Packers And Movers Alirajpur",
  "Packers And Movers Itarsi",
  "Packers And Movers Narmadapuram",
  "Packers And Movers Jabalpur",
  "Packers And Movers Ashok Nagar",
  "Packers And Movers Guna",
  "Packers And Movers Gwalior",
  "Packers And Movers Shivpuri",
  "Packers And Movers Nagda",
  "Packers And Movers Sanwer",
  "Packers And Movers Mhow",
  "Packers And Movers Pithampur",
  "Packers And Movers Pipariya",
  "Packers And Movers Gadarwara",
  "Packers And Movers Kareli",
];
function TT() {
  return h.jsx("div", {
    className: "overflow-hidden bg-[#C62828] text-white py-2",
    children: h.jsx("div", {
      className: "whitespace-nowrap animate-marquee flex gap-10",
      children: [...Zg, ...Zg].map((t, i) =>
        h.jsxs(
          "div",
          {
            className:
              "flex items-center gap-2 text-sm font-medium hover:text-yellow-300 transition-all",
            children: [
              h.jsx(wT, { className: "text-lg" }),
              h.jsx("span", { children: t }),
            ],
          },
          i,
        ),
      ),
    }),
  });
}
/**
 * @license lucide-react v0.537.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const MT = (t) => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  ET = (t) =>
    t.replace(/^([A-Z])|[\s-_]+(\w)/g, (i, s, r) =>
      r ? r.toUpperCase() : s.toLowerCase(),
    ),
  Qg = (t) => {
    const i = ET(t);
    return i.charAt(0).toUpperCase() + i.slice(1);
  },
  fy = (...t) =>
    t
      .filter((i, s, r) => !!i && i.trim() !== "" && r.indexOf(i) === s)
      .join(" ")
      .trim(),
  AT = (t) => {
    for (const i in t)
      if (i.startsWith("aria-") || i === "role" || i === "title") return !0;
  };
/**
 * @license lucide-react v0.537.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var jT = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.537.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const CT = A.forwardRef(
  (
    {
      color: t = "currentColor",
      size: i = 24,
      strokeWidth: s = 2,
      absoluteStrokeWidth: r,
      className: o = "",
      children: c,
      iconNode: d,
      ...m
    },
    p,
  ) =>
    A.createElement(
      "svg",
      {
        ref: p,
        ...jT,
        width: i,
        height: i,
        stroke: t,
        strokeWidth: r ? (Number(s) * 24) / Number(i) : s,
        className: fy("lucide", o),
        ...(!c && !AT(m) && { "aria-hidden": "true" }),
        ...m,
      },
      [
        ...d.map(([g, v]) => A.createElement(g, v)),
        ...(Array.isArray(c) ? c : [c]),
      ],
    ),
);
/**
 * @license lucide-react v0.537.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const hy = (t, i) => {
  const s = A.forwardRef(({ className: r, ...o }, c) =>
    A.createElement(CT, {
      ref: c,
      iconNode: i,
      className: fy(`lucide-${MT(Qg(t))}`, `lucide-${t}`, r),
      ...o,
    }),
  );
  return ((s.displayName = Qg(t)), s);
};
/**
 * @license lucide-react v0.537.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const NT = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]],
  RT = hy("chevron-down", NT);
/**
 * @license lucide-react v0.537.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const DT = [
    [
      "path",
      {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
        key: "r04s7s",
      },
    ],
  ],
  OT = hy("star", DT);
function ao(t, i, s, r) {
  return new (s || (s = Promise))(function (o, c) {
    function d(g) {
      try {
        p(r.next(g));
      } catch (v) {
        c(v);
      }
    }
    function m(g) {
      try {
        p(r.throw(g));
      } catch (v) {
        c(v);
      }
    }
    function p(g) {
      var v;
      g.done
        ? o(g.value)
        : ((v = g.value),
          v instanceof s
            ? v
            : new s(function (y) {
                y(v);
              })).then(d, m);
    }
    p((r = r.apply(t, [])).next());
  });
}
function ai(t, i) {
  var s,
    r,
    o,
    c,
    d = {
      label: 0,
      sent: function () {
        if (1 & o[0]) throw o[1];
        return o[1];
      },
      trys: [],
      ops: [],
    };
  return (
    (c = { next: m(0), throw: m(1), return: m(2) }),
    typeof Symbol == "function" &&
      (c[Symbol.iterator] = function () {
        return this;
      }),
    c
  );
  function m(p) {
    return function (g) {
      return (function (v) {
        if (s) throw new TypeError("Generator is already executing.");
        for (; d; )
          try {
            if (
              ((s = 1),
              r &&
                (o =
                  2 & v[0]
                    ? r.return
                    : v[0]
                      ? r.throw || ((o = r.return) && o.call(r), 0)
                      : r.next) &&
                !(o = o.call(r, v[1])).done)
            )
              return o;
            switch (((r = 0), o && (v = [2 & v[0], o.value]), v[0])) {
              case 0:
              case 1:
                o = v;
                break;
              case 4:
                return (d.label++, { value: v[1], done: !1 });
              case 5:
                (d.label++, (r = v[1]), (v = [0]));
                continue;
              case 7:
                ((v = d.ops.pop()), d.trys.pop());
                continue;
              default:
                if (
                  ((o = d.trys),
                  !(
                    (o = o.length > 0 && o[o.length - 1]) ||
                    (v[0] !== 6 && v[0] !== 2)
                  ))
                ) {
                  d = 0;
                  continue;
                }
                if (v[0] === 3 && (!o || (v[1] > o[0] && v[1] < o[3]))) {
                  d.label = v[1];
                  break;
                }
                if (v[0] === 6 && d.label < o[1]) {
                  ((d.label = o[1]), (o = v));
                  break;
                }
                if (o && d.label < o[2]) {
                  ((d.label = o[2]), d.ops.push(v));
                  break;
                }
                (o[2] && d.ops.pop(), d.trys.pop());
                continue;
            }
            v = i.call(t, d);
          } catch (y) {
            ((v = [6, y]), (r = 0));
          } finally {
            s = o = 0;
          }
        if (5 & v[0]) throw v[1];
        return { value: v[0] ? v[1] : void 0, done: !0 };
      })([p, g]);
    };
  }
}
function Td(t) {
  var i = typeof Symbol == "function" && Symbol.iterator,
    s = i && t[i],
    r = 0;
  if (s) return s.call(t);
  if (t && typeof t.length == "number")
    return {
      next: function () {
        return (
          t && r >= t.length && (t = void 0),
          { value: t && t[r++], done: !t }
        );
      },
    };
  throw new TypeError(
    i ? "Object is not iterable." : "Symbol.iterator is not defined.",
  );
}
function Xt(t, i) {
  var s = typeof Symbol == "function" && t[Symbol.iterator];
  if (!s) return t;
  var r,
    o,
    c = s.call(t),
    d = [];
  try {
    for (; (i === void 0 || i-- > 0) && !(r = c.next()).done; ) d.push(r.value);
  } catch (m) {
    o = { error: m };
  } finally {
    try {
      r && !r.done && (s = c.return) && s.call(c);
    } finally {
      if (o) throw o.error;
    }
  }
  return d;
}
function Jt(t, i, s) {
  if (arguments.length === 2)
    for (var r, o = 0, c = i.length; o < c; o++)
      (!r && o in i) ||
        (r || (r = Array.prototype.slice.call(i, 0, o)), (r[o] = i[o]));
  return t.concat(r || Array.prototype.slice.call(i));
}
function Wg(t, i, s, r, o) {
  for (var c = [], d = 5; d < arguments.length; d++) c[d - 5] = arguments[d];
  return ao(this, void 0, void 0, function () {
    var m, p, g, v, y, b;
    return ai(this, function (T) {
      switch (T.label) {
        case 0:
          (T.trys.push([0, 12, 13, 14]),
            (m = Td(c)),
            (p = m.next()),
            (T.label = 1));
        case 1:
          if (p.done) return [3, 11];
          switch (((g = p.value), typeof g)) {
            case "string":
              return [3, 2];
            case "number":
              return [3, 4];
            case "function":
              return [3, 6];
          }
          return [3, 8];
        case 2:
          return [4, PT(t, i, g, s, r, o)];
        case 3:
          return (T.sent(), [3, 10]);
        case 4:
          return [4, my(g)];
        case 5:
          return (T.sent(), [3, 10]);
        case 6:
          return [4, g.apply(void 0, Jt([t, i, s, r, o], Xt(c), !1))];
        case 7:
          return (T.sent(), [3, 10]);
        case 8:
          return [4, g];
        case 9:
          (T.sent(), (T.label = 10));
        case 10:
          return ((p = m.next()), [3, 1]);
        case 11:
          return [3, 14];
        case 12:
          return ((v = T.sent()), (y = { error: v }), [3, 14]);
        case 13:
          try {
            p && !p.done && (b = m.return) && b.call(m);
          } finally {
            if (y) throw y.error;
          }
          return [7];
        case 14:
          return [2];
      }
    });
  });
}
function PT(t, i, s, r, o, c) {
  return ao(this, void 0, void 0, function () {
    var d, m;
    return ai(this, function (p) {
      switch (p.label) {
        case 0:
          return (
            (d = t.textContent || ""),
            (m = (function (g, v) {
              var y = Xt(v).slice(0);
              return Jt(Jt([], Xt(g), !1), [NaN], !1).findIndex(
                function (b, T) {
                  return y[T] !== b;
                },
              );
            })(d, s)),
            [
              4,
              zT(
                t,
                Jt(Jt([], Xt(kT(d, i, m)), !1), Xt(LT(s, i, m)), !1),
                r,
                o,
                c,
              ),
            ]
          );
        case 1:
          return (p.sent(), [2]);
      }
    });
  });
}
function my(t) {
  return ao(this, void 0, void 0, function () {
    return ai(this, function (i) {
      switch (i.label) {
        case 0:
          return [
            4,
            new Promise(function (s) {
              return setTimeout(s, t);
            }),
          ];
        case 1:
          return (i.sent(), [2]);
      }
    });
  });
}
function zT(t, i, s, r, o) {
  return ao(this, void 0, void 0, function () {
    var c, d, m, p, g, v, y, b, T, S, C, O, M;
    return ai(this, function (D) {
      switch (D.label) {
        case 0:
          if (((c = i), o)) {
            for (d = 0, m = 1; m < i.length; m++)
              if (
                ((p = Xt([i[m - 1], i[m]], 2)),
                (g = p[0]),
                (v = p[1]).length > g.length || v === "")
              ) {
                d = m;
                break;
              }
            c = i.slice(d, i.length);
          }
          D.label = 1;
        case 1:
          (D.trys.push([1, 6, 7, 8]),
            (y = Td(
              (function (R) {
                var U, z, F, Z, H, I, Q;
                return ai(this, function ($) {
                  switch ($.label) {
                    case 0:
                      ((U = function (te) {
                        return ai(this, function (he) {
                          switch (he.label) {
                            case 0:
                              return [
                                4,
                                {
                                  op: function (Me) {
                                    return requestAnimationFrame(function () {
                                      return (Me.textContent = te);
                                    });
                                  },
                                  opCode: function (Me) {
                                    var xe = Me.textContent || "";
                                    return te === "" || xe.length > te.length
                                      ? "DELETE"
                                      : "WRITING";
                                  },
                                },
                              ];
                            case 1:
                              return (he.sent(), [2]);
                          }
                        });
                      }),
                        ($.label = 1));
                    case 1:
                      ($.trys.push([1, 6, 7, 8]),
                        (z = Td(R)),
                        (F = z.next()),
                        ($.label = 2));
                    case 2:
                      return F.done ? [3, 5] : ((Z = F.value), [5, U(Z)]);
                    case 3:
                      ($.sent(), ($.label = 4));
                    case 4:
                      return ((F = z.next()), [3, 2]);
                    case 5:
                      return [3, 8];
                    case 6:
                      return ((H = $.sent()), (I = { error: H }), [3, 8]);
                    case 7:
                      try {
                        F && !F.done && (Q = z.return) && Q.call(z);
                      } finally {
                        if (I) throw I.error;
                      }
                      return [7];
                    case 8:
                      return [2];
                  }
                });
              })(c),
            )),
            (b = y.next()),
            (D.label = 2));
        case 2:
          return b.done
            ? [3, 5]
            : ((T = b.value),
              (S =
                T.opCode(t) === "WRITING"
                  ? s + s * (Math.random() - 0.5)
                  : r + r * (Math.random() - 0.5)),
              T.op(t),
              [4, my(S)]);
        case 3:
          (D.sent(), (D.label = 4));
        case 4:
          return ((b = y.next()), [3, 2]);
        case 5:
          return [3, 8];
        case 6:
          return ((C = D.sent()), (O = { error: C }), [3, 8]);
        case 7:
          try {
            b && !b.done && (M = y.return) && M.call(y);
          } finally {
            if (O) throw O.error;
          }
          return [7];
        case 8:
          return [2];
      }
    });
  });
}
function LT(t, i, s) {
  var r, o;
  return (
    s === void 0 && (s = 0),
    ai(this, function (c) {
      switch (c.label) {
        case 0:
          ((r = i(t)), (o = r.length), (c.label = 1));
        case 1:
          return s < o ? [4, r.slice(0, ++s).join("")] : [3, 3];
        case 2:
          return (c.sent(), [3, 1]);
        case 3:
          return [2];
      }
    })
  );
}
function kT(t, i, s) {
  var r, o;
  return (
    s === void 0 && (s = 0),
    ai(this, function (c) {
      switch (c.label) {
        case 0:
          ((r = i(t)), (o = r.length), (c.label = 1));
        case 1:
          return o > s ? [4, r.slice(0, --o).join("")] : [3, 3];
        case 2:
          return (c.sent(), [3, 1]);
        case 3:
          return [2];
      }
    })
  );
}
var BT = "index-module_type__E-SaG";
(function (t, i) {
  i === void 0 && (i = {});
  var s = i.insertAt;
  if (typeof document < "u") {
    var r = document.head || document.getElementsByTagName("head")[0],
      o = document.createElement("style");
    ((o.type = "text/css"),
      s === "top" && r.firstChild
        ? r.insertBefore(o, r.firstChild)
        : r.appendChild(o),
      o.styleSheet
        ? (o.styleSheet.cssText = t)
        : o.appendChild(document.createTextNode(t)));
  }
})(`.index-module_type__E-SaG::after {
  content: '|';
  animation: index-module_cursor__PQg0P 1.1s infinite step-start;
}

@keyframes index-module_cursor__PQg0P {
  50% {
    opacity: 0;
  }
}
`);
var VT = A.memo(
  A.forwardRef(function (t, i) {
    var s = t.sequence,
      r = t.repeat,
      o = t.className,
      c = t.speed,
      d = c === void 0 ? 40 : c,
      m = t.deletionSpeed,
      p = t.omitDeletionAnimation,
      g = p !== void 0 && p,
      v = t.preRenderFirstString,
      y = v !== void 0 && v,
      b = t.wrapper,
      T = b === void 0 ? "span" : b,
      S = t.splitter,
      C =
        S === void 0
          ? function (E) {
              return Jt([], Xt(E), !1);
            }
          : S,
      O = t.cursor,
      M = O === void 0 || O,
      D = t.style,
      R = (function (E, G) {
        var ee = {};
        for (var J in E)
          Object.prototype.hasOwnProperty.call(E, J) &&
            G.indexOf(J) < 0 &&
            (ee[J] = E[J]);
        if (E != null && typeof Object.getOwnPropertySymbols == "function") {
          var ae = 0;
          for (J = Object.getOwnPropertySymbols(E); ae < J.length; ae++)
            G.indexOf(J[ae]) < 0 &&
              Object.prototype.propertyIsEnumerable.call(E, J[ae]) &&
              (ee[J[ae]] = E[J[ae]]);
        }
        return ee;
      })(t, [
        "sequence",
        "repeat",
        "className",
        "speed",
        "deletionSpeed",
        "omitDeletionAnimation",
        "preRenderFirstString",
        "wrapper",
        "splitter",
        "cursor",
        "style",
      ]),
      U = R["aria-label"],
      z = R["aria-hidden"],
      F = R.role;
    m || (m = d);
    var Z = new Array(2).fill(40);
    [d, m].forEach(function (E, G) {
      switch (typeof E) {
        case "number":
          Z[G] = Math.abs(E - 100);
          break;
        case "object":
          var ee = E.type,
            J = E.value;
          if (typeof J != "number") break;
          ee === "keyStrokeDelayInMs" && (Z[G] = J);
      }
    });
    var H,
      I,
      Q,
      $,
      te,
      he,
      Me = Z[0],
      xe = Z[1],
      L = (function (E, G) {
        G === void 0 && (G = null);
        var ee = A.useRef(G);
        return (
          A.useEffect(
            function () {
              E &&
                (typeof E == "function"
                  ? E(ee.current)
                  : (E.current = ee.current));
            },
            [E],
          ),
          ee
        );
      })(i),
      K = BT;
    ((H = o ? "".concat(M ? K + " " : "").concat(o) : M ? K : ""),
      (I = A.useRef(function () {
        var E,
          G = s;
        r === 1 / 0
          ? (E = Wg)
          : typeof r == "number" &&
            (G = Array(1 + r)
              .fill(s)
              .flat());
        var ee = E ? Jt(Jt([], Xt(G), !1), [E], !1) : Jt([], Xt(G), !1);
        return (
          Wg.apply(void 0, Jt([L.current, C, Me, xe, g], Xt(ee), !1)),
          function () {
            L.current;
          }
        );
      })),
      (Q = A.useRef()),
      ($ = A.useRef(!1)),
      (te = A.useRef(!1)),
      (he = Xt(A.useState(0), 2)[1]),
      $.current && (te.current = !0),
      A.useEffect(function () {
        return (
          $.current || ((Q.current = I.current()), ($.current = !0)),
          he(function (E) {
            return E + 1;
          }),
          function () {
            te.current && Q.current && Q.current();
          }
        );
      }, []));
    var W = T,
      ne = y
        ? s.find(function (E) {
            return typeof E == "string";
          }) || ""
        : null;
    return Re.createElement(W, {
      "aria-hidden": z,
      "aria-label": U,
      role: F,
      style: D,
      className: H,
      children: U
        ? Re.createElement("span", {
            "aria-hidden": "true",
            ref: L,
            children: ne,
          })
        : ne,
      ref: U ? void 0 : L,
    });
  }),
  function (t, i) {
    return !0;
  },
);
const _T = "https://www.gkpackers.in/assets/gk4-DY7u3rzN.jpg",
  UT = "https://www.gkpackers.in/assets/gk5-C3e7G6lN.jpg",
  HT = "https://www.gkpackers.in/assets/gk6-Cvl_7j5M.jpg",
  $g = [_T, UT, HT],
  Gu = [
    "Safe • Fast • Reliable Relocation 🚚",
    "Your Belongings, Our Responsibility 📦",
    "Stress-Free Moving Experience ✅",
    "Trusted Packers & Movers Since Years",
  ],
  GT = () => {
    const [t, i] = A.useState(0),
      [s, r] = A.useState(0);
    return (
      A.useEffect(() => {
        const o = setInterval(() => {
            i((d) => (d + 1) % $g.length);
          }, 4500),
          c = setInterval(() => {
            r((d) => (d + 1) % Gu.length);
          }, 4e3);
        return () => {
          (clearInterval(o), clearInterval(c));
        };
      }, []),
      h.jsxs("section", {
        className: "relative w-full h-screen overflow-hidden font-sans",
        children: [
          h.jsx(Rn, {
            children: h.jsx(
              oe.img,
              {
                src: $g[t],
                alt: "Gurukirpa Relocation Packers Movers",
                initial: { opacity: 0, scale: 1.05 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0 },
                transition: { duration: 1.2 },
                className: "absolute inset-0 w-full h-full object-cover",
              },
              t,
            ),
          }),
          h.jsx("div", { className: "absolute inset-0 bg-black/65 z-10" }),
          h.jsxs("div", {
            className:
              "absolute top-6 right-6 z-20 max-w-xs text-right hidden md:block",
            children: [
              h.jsx("p", {
                className: "text-sm text-gray-300",
                children: "Gurukirpa Relocation",
              }),
              h.jsx("p", {
                className: "text-xs text-blue-800 tracking-wide",
                children: "Packers • Movers • Logistics",
              }),
            ],
          }),
          h.jsxs("div", {
            className:
              "relative z-20 w-full h-full flex flex-col items-center justify-center text-center px-4",
            children: [
              h.jsx(VT, {
                sequence: [
                  "GURUKIRPA RELOCATION",
                  2e3,
                  "PACKERS & MOVERS EXPERTS",
                  2e3,
                  "SAFE & HASSLE-FREE SHIFTING",
                  2e3,
                ],
                wrapper: "h1",
                speed: 50,
                repeat: 1 / 0,
                className:
                  "text-white text-3xl sm:text-4xl md:text-6xl font-extrabold uppercase tracking-wide",
              }),
              h.jsx("div", {
                className: "h-10 mt-4 overflow-hidden",
                children: h.jsx(Rn, {
                  mode: "wait",
                  children: h.jsx(
                    oe.p,
                    {
                      initial: { opacity: 0, y: 20 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: -20 },
                      transition: { duration: 0.6 },
                      className:
                        "text-purple-400 text-sm sm:text-base md:text-lg font-medium",
                      children: Gu[s],
                    },
                    Gu[s],
                  ),
                }),
              }),
              h.jsx("p", {
                className:
                  "text-gray-200 text-sm sm:text-base md:text-lg mt-5 max-w-3xl leading-relaxed",
                children:
                  "Gurukirpa Relocation provides professional packing, moving and logistics services for homes and businesses. We ensure safe handling, timely delivery, and complete peace of mind.",
              }),
              h.jsxs("div", {
                className:
                  "flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto",
                children: [
                  h.jsx(oe.a, {
                    href: "/contact",
                    whileHover: { scale: 1.05 },
                    whileTap: { scale: 0.95 },
                    className:
                      "bg-[#C1272D] text-white font-semibold px-6 py-3 rounded-full text-sm sm:text-base shadow-md text-center",
                    children: "Get Free Quote",
                  }),
                  h.jsx(oe.a, {
                    href: "/services",
                    whileHover: { scale: 1.05 },
                    whileTap: { scale: 0.95 },
                    className:
                      "border border-white text-white font-semibold px-6 py-3 rounded-full text-sm sm:text-base text-center hover:bg-white hover:text-black transition",
                    children: "Our Services",
                  }),
                ],
              }),
            ],
          }),
          h.jsx(oe.div, {
            initial: { opacity: 0 },
            animate: { opacity: 1, y: [0, 10, 0] },
            transition: { delay: 1.5, duration: 2, repeat: 1 / 0 },
            className:
              "absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20",
            children: h.jsx(RT, { className: "text-white", size: 28 }),
          }),
        ],
      })
    );
  },
  qu = [
    "Khargone",
    "Khandwa",
    "Harda",
    "Ujjain",
    "Burhanpur",
    "Barwani",
    "Nepanagar",
    "Sanawad",
    "Jhabua",
    "Neemuch",
    "Mandsaur",
    "Ratlam",
    "Nagda",
    "Manawar",
    "Kukshi",
    "Alirajpur",
    "Dewas",
    "Sehore",
    "Ashta",
    "Shajapur",
    "Bhopal",
    "Gwalior",
    "Guna",
    "Shivpuri",
    "Ashok Nagar",
    "Sagar",
    "Tikamgarh",
    "Chatarpur",
    "Jabalpur",
    "Pipariya",
    "Gadarwara",
    "Narsinghpur",
    "Narmadapuram",
    "Itarsi",
    "Rewa",
    "Satna",
    "Katni",
    "Singrauli",
    "Rajgarh",
    "Biaora",
    "Petlawad",
    "Kareli",
    "Chindwara",
    "Vidisha",
    "Betul",
    "Agar Malwa",
    "Datia",
    "Maihar",
    "Sidhi",
    "Dhar",
    "Pithampur",
    "Mhow",
    "Sanwer",
    "Manasa",
  ],
  ks = 12,
  qT = () => {
    const [t, i] = A.useState(ks),
      s = () => {
        i((o) => Math.min(o + ks, qu.length));
      },
      r = () => {
        i((o) => Math.max(o - ks, ks));
      };
    return h.jsxs("section", {
      className:
        "relative w-full py-8 px-4 bg-[#F7F7F7] text-black font-sans overflow-hidden",
      children: [
        h.jsx("svg", {
          className:
            "absolute top-[-120px] left-[-120px] w-[400px] h-[400px] opacity-10",
          viewBox: "0 0 400 400",
          fill: "none",
          children: h.jsx("circle", {
            cx: "200",
            cy: "200",
            r: "180",
            stroke: "#C1272D",
            strokeWidth: "3",
          }),
        }),
        h.jsx("svg", {
          className:
            "absolute bottom-[-140px] right-[-140px] w-[450px] h-[450px] opacity-10",
          viewBox: "0 0 400 400",
          fill: "none",
          children: h.jsx("circle", {
            cx: "200",
            cy: "200",
            r: "190",
            stroke: "#C1272D",
            strokeWidth: "3",
          }),
        }),
        h.jsxs("div", {
          className: "relative z-10 text-center max-w-5xl mx-auto mb-14",
          children: [
            h.jsx("h2", {
              className:
                "text-4xl md:text-5xl font-extrabold text-[#C1272D] tracking-wide",
              children: "Gurukirpa Relocation Packers & Movers",
            }),
            h.jsxs("p", {
              className: "mt-4 text-gray-700 text-lg md:text-xl italic",
              children: [
                "Trusted Shifting, Every Time",
                h.jsx("br", { className: "hidden md:block" }),
                "Making Every Move Stress-Free & Secure",
              ],
            }),
          ],
        }),
        h.jsxs("div", {
          className: "relative z-10 max-w-7xl mx-auto",
          children: [
            h.jsx("div", {
              className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4",
              children: qu.slice(0, t).map((o, c) =>
                h.jsx(
                  "div",
                  {
                    className: `text-center px-4 py-2 rounded-full text-sm font-semibold
              bg-white border border-gray-300 text-gray-800
              hover:border-[#C1272D] hover:text-[#C1272D]
              transition-all duration-300 cursor-pointer`,
                    children: o,
                  },
                  c,
                ),
              ),
            }),
            h.jsxs("div", {
              className: "mt-5 flex justify-center gap-4 flex-wrap",
              children: [
                t < qu.length &&
                  h.jsx("button", {
                    onClick: s,
                    className: `px-8 py-3 cursor-pointer rounded-full text-sm font-light
              bg-[#C1272D] text-white
              hover:bg-black transition-all duration-300 shadow-md`,
                    children: "Show More Cities",
                  }),
                t > ks &&
                  h.jsx("button", {
                    onClick: r,
                    className: `px-8 py-3  cursor-pointer rounded-full text-sm font-light
              border border-gray-400 text-gray-700 bg-white
              hover:border-[#C1272D] hover:text-[#C1272D]
              transition-all duration-300 shadow-sm`,
                    children: "Show Less",
                  }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  YT = { red: "#C1272D" },
  Yu = {
    "Safety & Insurance": {
      icon: h.jsx(F6, { className: "text-xl text-blue-700" }),
      faqs: [
        {
          question: "How safe is my household or office goods during shifting?",
          answer:
            "At Gurukirpa Relocation, we use premium packing materials, double-layer wrapping, and trained professionals to ensure complete safety of your goods during transit.",
        },
        {
          question: "Do you provide insurance coverage?",
          answer:
            "Yes, we offer transit insurance options to safeguard your belongings against any unforeseen circumstances during relocation.",
        },
      ],
    },
    "Packing & Moving Process": {
      icon: h.jsx(yf, { className: "text-xl text-blue-700" }),
      faqs: [
        {
          question: "What packing materials do you use?",
          answer:
            "We use high-quality cartons, bubble wrap, stretch films, corrugated sheets, and customized wooden crates for fragile items.",
        },
        {
          question: "Do you handle local and long-distance moves?",
          answer:
            "Absolutely. We specialize in local shifting, intercity moves, and long-distance relocation across India.",
        },
      ],
    },
    "Storage & Warehousing": {
      icon: h.jsx(W6, { className: "text-xl text-blue-700" }),
      faqs: [
        {
          question: "Do you offer warehousing services?",
          answer:
            "Yes, we provide secure, clean, and monitored storage facilities for short-term and long-term requirements.",
        },
      ],
    },
    "Support & Service": {
      icon: h.jsx(K6, { className: "text-xl text-blue-700" }),
      faqs: [
        {
          question: "Is customer support available during shifting?",
          answer:
            "Yes, our support team stays connected throughout the moving process to provide real-time updates and assistance.",
        },
        {
          question: "Why choose Gurukirpa Relocation Packers & Movers?",
          answer:
            "With years of experience, transparent pricing, skilled manpower, and timely delivery, Gurukirpa ensures stress-free relocation every time.",
        },
      ],
    },
  };
function xf() {
  const [t, i] = A.useState("Safety & Insurance"),
    [s, r] = A.useState(null);
  return h.jsxs("section", {
    className:
      "relative w-full py-8 px-6 overflow-hidden font-[Poppins] bg-[#F9FAFB]",
    children: [
      h.jsx("svg", {
        className: "absolute top-[-120px] left-[-120px] w-[420px] opacity-10",
        viewBox: "0 0 200 200",
        children: h.jsx("path", {
          fill: YT.red,
          d: "M47.5,-66.2C60.5,-56.1,69.4,-41.3,73.6,-25.3C77.8,-9.4,77.2,7.6,69.3,20.9C61.4,34.3,46.2,44,30.2,53.4C14.3,62.9,-2.5,72.1,-19.4,71.3C-36.2,70.5,-53.1,59.7,-62.4,45.2C-71.7,30.7,-73.4,12.6,-69.2,-3.5C-65,-19.6,-54.9,-33.7,-42.1,-44.2C-29.3,-54.7,-14.7,-61.6,1.2,-63.2C17.1,-64.8,34.2,-61.1,47.5,-66.2Z",
          transform: "translate(100 100)",
        }),
      }),
      h.jsxs("div", {
        className: "relative z-10 text-center mb-12",
        children: [
          h.jsx("h2", {
            className: "text-4xl md:text-5xl font-extrabold text-[#1C1C1C]",
            children: "Frequently Asked Questions",
          }),
          h.jsxs("p", {
            className: "mt-4 text-lg text-gray-600 max-w-2xl mx-auto",
            children: [
              "Everything you need to know about",
              " ",
              h.jsx("span", {
                className: "text-[#C1272D] font-semibold",
                children: "Gurukirpa Relocation Packers & Movers",
              }),
            ],
          }),
        ],
      }),
      h.jsxs("div", {
        className:
          "relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row rounded-3xl overflow-hidden bg-white shadow-xl border border-gray-200",
        children: [
          h.jsx("div", {
            className: "md:w-1/3 bg-[#F5F5F5] p-6 space-y-4 border-r",
            children: Object.keys(Yu).map((o, c) =>
              h.jsxs(
                oe.button,
                {
                  whileHover: { scale: 1.04 },
                  onClick: () => {
                    (i(o), r(null));
                  },
                  className: `w-full flex items-center gap-3 px-5 py-4 rounded-xl font-semibold transition ${t === o ? "bg-[#C1272D] text-white shadow-lg" : "bg-white text-black hover:bg-gray-100"}`,
                  children: [Yu[o].icon, o],
                },
                c,
              ),
            ),
          }),
          h.jsx("div", {
            className: "md:w-2/3 p-8",
            children: h.jsx(Rn, {
              mode: "wait",
              children: h.jsx(
                oe.div,
                {
                  initial: { opacity: 0, x: 40 },
                  animate: { opacity: 1, x: 0 },
                  exit: { opacity: 0, x: -40 },
                  transition: { duration: 0.4 },
                  children: Yu[t].faqs.map((o, c) =>
                    h.jsxs(
                      "div",
                      {
                        className: "border-b py-5",
                        children: [
                          h.jsxs("button", {
                            onClick: () => r(s === c ? null : c),
                            className:
                              "w-full flex justify-between items-center text-left",
                            children: [
                              h.jsx("h3", {
                                className:
                                  "text-lg md:text-xl font-semibold text-black",
                                children: o.question,
                              }),
                              h.jsx(oe.span, {
                                animate: { rotate: s === c ? 45 : 0 },
                                className: "text-[#C1272D]",
                                children: h.jsx(I6, {}),
                              }),
                            ],
                          }),
                          h.jsx(Rn, {
                            children:
                              s === c &&
                              h.jsx(oe.p, {
                                initial: { opacity: 0, y: 8 },
                                animate: { opacity: 1, y: 0 },
                                exit: { opacity: 0, y: 8 },
                                className: "mt-3 text-gray-600 leading-relaxed",
                                children: o.answer,
                              }),
                          }),
                        ],
                      },
                      c,
                    ),
                  ),
                },
                t,
              ),
            }),
          }),
        ],
      }),
    ],
  });
}
const Iu = [
  {
    city: "Ujjain",
    services: [
      "Packers And Movers Ujjain Madhya Pradesh India",
      "Best Packers And Movers Ujjain Madhya Pradesh India",
      "Packers And Movers Nearby Ujjain Madhya Pradesh India",
      "Local Packers And Movers Ujjain Madhya Pradesh India",
    ],
  },
  {
    city: "Dewas",
    services: [
      "Packers And Movers Dewas Madhya Pradesh India",
      "Best Packers And Movers Dewas Madhya Pradesh India",
      "Packers And Movers Nearby Dewas Madhya Pradesh India",
      "Local Packers And Movers Dewas Madhya Pradesh India",
    ],
  },
  {
    city: "Khargone",
    services: [
      "Packers And Movers Khargone Madhya Pradesh India",
      "Best Packers And Movers Khargone Madhya Pradesh India",
      "Packers And Movers Nearby Khargone Madhya Pradesh India",
      "Local Packers And Movers Khargone Madhya Pradesh India",
    ],
  },
  {
    city: "Dhar",
    services: [
      "Packers And Movers Dhar Madhya Pradesh India",
      "Best Packers And Movers Dhar Madhya Pradesh India",
      "Packers And Movers Nearby Dhar Madhya Pradesh India",
      "Local Packers And Movers Dhar Madhya Pradesh India",
    ],
  },
  {
    city: "Nagda",
    services: [
      "Packers And Movers Nagda Madhya Pradesh India",
      "Best Packers And Movers Nagda Madhya Pradesh India",
      "Packers And Movers Nearby Nagda Madhya Pradesh India",
      "Local Packers And Movers Nagda Madhya Pradesh India",
    ],
  },
  {
    city: "Neemuch",
    services: [
      "Packers And Movers Neemuch Madhya Pradesh India",
      "Best Packers And Movers Neemuch Madhya Pradesh India",
      "Packers And Movers Nearby Neemuch Madhya Pradesh India",
      "Local Packers And Movers Neemuch Madhya Pradesh India",
    ],
  },
  {
    city: "Mandsaur",
    services: [
      "Packers And Movers Mandsaur Madhya Pradesh India",
      "Best Packers And Movers Mandsaur Madhya Pradesh India",
      "Packers And Movers Nearby Mandsaur Madhya Pradesh India",
      "Local Packers And Movers Mandsaur Madhya Pradesh India",
    ],
  },
  {
    city: "Bhopal",
    services: [
      "Packers And Movers Bhopal Madhya Pradesh India",
      "Best Packers And Movers Bhopal Madhya Pradesh India",
      "Packers And Movers Nearby Bhopal Madhya Pradesh India",
      "Local Packers And Movers Bhopal Madhya Pradesh India",
    ],
  },
  {
    city: "Jabalpur",
    services: [
      "Packers And Movers Jabalpur Madhya Pradesh India",
      "Best Packers And Movers Jabalpur Madhya Pradesh India",
      "Packers And Movers Nearby Jabalpur Madhya Pradesh India",
      "Local Packers And Movers Jabalpur Madhya Pradesh India",
    ],
  },
  {
    city: "Khandwa",
    services: [
      "Packers And Movers Khandwa Madhya Pradesh India",
      "Best Packers And Movers Khandwa Madhya Pradesh India",
      "Packers And Movers Nearby Khandwa Madhya Pradesh India",
      "Local Packers And Movers Khandwa Madhya Pradesh India",
    ],
  },
  {
    city: "Shajapur",
    services: [
      "Packers And Movers Shajapur Madhya Pradesh India",
      "Best Packers And Movers Shajapur Madhya Pradesh India",
      "Packers And Movers Nearby Shajapur Madhya Pradesh India",
      "Local Packers And Movers Shajapur Madhya Pradesh India",
    ],
  },
  {
    city: "Kukshi",
    services: [
      "Packers And Movers Kukshi Madhya Pradesh India",
      "Best Packers And Movers Kukshi Madhya Pradesh India",
      "Packers And Movers Nearby Kukshi Madhya Pradesh India",
      "Local Packers And Movers Kukshi Madhya Pradesh India",
    ],
  },
  {
    city: "Alirajpur",
    services: [
      "Packers And Movers Alirajpur Madhya Pradesh India",
      "Best Packers And Movers Alirajpur Madhya Pradesh India",
      "Packers And Movers Nearby Alirajpur Madhya Pradesh India",
      "Local Packers And Movers Alirajpur Madhya Pradesh India",
    ],
  },
  {
    city: "Barwani",
    services: [
      "Packers And Movers Barwani Madhya Pradesh India",
      "Best Packers And Movers Barwani Madhya Pradesh India",
      "Packers And Movers Nearby Barwani Madhya Pradesh India",
      "Local Packers And Movers Barwani Madhya Pradesh India",
    ],
  },
  {
    city: "Harda",
    services: [
      "Packers And Movers Harda Madhya Pradesh India",
      "Best Packers And Movers Harda Madhya Pradesh India",
      "Packers And Movers Nearby Harda Madhya Pradesh India",
      "Local Packers And Movers Harda Madhya Pradesh India",
    ],
  },
  {
    city: "Narmadapuram",
    services: [
      "Packers And Movers Narmadapurm Madhya Pradesh India",
      "Best Packers And Movers Narmadapurm Madhya Pradesh India",
      "Packers And Movers Nearby Narmadapurm Madhya Pradesh India",
      "Local Packers And Movers Narmadapurm Madhya Pradesh India",
    ],
  },
  {
    city: "Itarsi",
    services: [
      "Packers And Movers Itarsi Madhya Pradesh India",
      "Best Packers And Movers Itarsi Madhya Pradesh India",
      "Packers And Movers Nearby Itarsi Madhya Pradesh India",
      "Local Packers And Movers Itarsi Madhya Pradesh India",
    ],
  },
  {
    city: "Gwalior",
    services: [
      "Packers And Movers Gwalior Madhya Pradesh India",
      "Best Packers And Movers Gwalior Madhya Pradesh India",
      "Packers And Movers Nearby Gwalior Madhya Pradesh India",
      "Local Packers And Movers Gwalior Madhya Pradesh India",
    ],
  },
  {
    city: "Guna",
    services: [
      "Packers And Movers Guna Madhya Pradesh India",
      "Best Packers And Movers Guna Madhya Pradesh India",
      "Packers And Movers Nearby Guna Madhya Pradesh India",
      "Local Packers And Movers Guna Madhya Pradesh India",
    ],
  },
  {
    city: "Ashok Nagar",
    services: [
      "Packers And Movers Ashok Nagar Madhya Pradesh India",
      "Best Packers And Movers Ashok Nagar Madhya Pradesh India",
      "Packers And Movers Nearby Ashok Nagar Madhya Pradesh India",
      "Local Packers And Movers Ashok Nagar Madhya Pradesh India",
    ],
  },
  {
    city: "Burhanpur",
    services: [
      "Packers And Movers Burhanpur Madhya Pradesh India",
      "Best Packers And Movers Burhanpur Madhya Pradesh India",
      "Packers And Movers Nearby Burhanpur Madhya Pradesh India",
      "Local Packers And Movers Burhanpur Madhya Pradesh India",
    ],
  },
  {
    city: "Indore",
    services: [
      "Packers And Movers Indore Madhya Pradesh India",
      "Best Packers And Movers Indore Madhya Pradesh India",
      "Packers And Movers Nearby Indore Madhya Pradesh India",
      "Local Packers And Movers Indore Madhya Pradesh India",
    ],
  },
  {
    city: "Satna",
    services: [
      "Packers And Movers Satna Madhya Pradesh India",
      "Best Packers And Movers Satna Madhya Pradesh India",
      "Packers And Movers Nearby Satna Madhya Pradesh India",
      "Local Packers And Movers Satna Madhya Pradesh India",
    ],
  },
  {
    city: "Sagar",
    services: [
      "Packers And Movers Sagar Madhya Pradesh India",
      "Best Packers And Movers Sagar Madhya Pradesh India",
      "Packers And Movers Nearby Sagar Madhya Pradesh India",
      "Local Packers And Movers Sagar Madhya Pradesh India",
    ],
  },
  {
    city: "Panchmari",
    services: [
      "Packers And Movers Panchmari Madhya Pradesh India",
      "Best Packers And Movers Panchmari Madhya Pradesh India",
      "Packers And Movers Nearby Panchmari Madhya Pradesh India",
      "Local Packers And Movers Panchmari Madhya Pradesh India",
    ],
  },
  {
    city: "Mhow",
    services: [
      "Packers And Movers Mhow Madhya Pradesh India",
      "Best Packers And Movers Mhow Madhya Pradesh India",
      "Packers And Movers Nearby Mhow Madhya Pradesh India",
      "Local Packers And Movers Mhow Madhya Pradesh India",
    ],
  },
  {
    city: "Pithampur",
    services: [
      "Packers And Movers Pithampur Madhya Pradesh India",
      "Best Packers And Movers Pithampur Madhya Pradesh India",
      "Packers And Movers Nearby Pithampur Madhya Pradesh India",
      "Local Packers And Movers Pithampur PithampurMadhya Pradesh India",
    ],
  },
  {
    city: "Sanawad",
    services: [
      "Packers And Movers Sanawad Madhya Pradesh India",
      "Best Packers And Movers Sanawad Madhya Pradesh India",
      "Packers And Movers Nearby Sanawad Madhya Pradesh India",
      "Local Packers And Movers Sanawad Madhya Pradesh India",
    ],
  },
  {
    city: "Barwah",
    services: [
      "Packers And Movers Barwah Madhya Pradesh India",
      "Best Packers And Movers Barwah Madhya Pradesh India",
      "Packers And Movers Nearby Barwah Madhya Pradesh India",
      "Local Packers And Movers Barwah Madhya Pradesh India",
    ],
  },
];
function IT() {
  const [t, i] = A.useState(2),
    s = Math.ceil(Iu.length / 2),
    r = Iu.slice(0, t * 2),
    o = () => i((d) => Math.min(d + 2, s)),
    c = () => i(3);
  return h.jsx("section", {
    className: "w-full bg-[#FAFAFA] py-8 px-6 md:px-12",
    children: h.jsxs("div", {
      className: "max-w-6xl mx-auto",
      children: [
        h.jsx("h2", {
          className: "text-4xl font-bold text-[#C62828] mb-4 text-center",
          children: "Gurukirpa Relocation - Madhya Pradesh",
        }),
        h.jsx("p", {
          className: "text-center text-gray-700 mb-12 max-w-3xl mx-auto",
          children:
            "We provide top-notch relocation services across Madhya Pradesh. Our expert team ensures a safe, hassle-free move for your home, office, or business.",
        }),
        h.jsx("div", {
          className: "grid grid-cols-1 md:grid-cols-2 gap-8",
          children: h.jsx(Rn, {
            children: r.map((d, m) =>
              h.jsxs(
                oe.div,
                {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: 20 },
                  transition: { duration: 0.4, delay: m * 0.05 },
                  className:
                    "relative p-6 bg-gradient-to-br from-white via-gray-50 to-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden",
                  children: [
                    h.jsx("svg", {
                      className:
                        "absolute -top-6 -right-6 w-20 h-20 text-[#C62828]/20",
                      fill: "none",
                      stroke: "currentColor",
                      viewBox: "0 0 100 100",
                      children: h.jsx("circle", {
                        cx: "50",
                        cy: "50",
                        r: "48",
                        strokeWidth: "4",
                      }),
                    }),
                    h.jsxs("h3", {
                      className:
                        "text-2xl font-semibold text-black flex items-center gap-3 mb-4",
                      children: [
                        h.jsx(yf, { className: "text-[#C62828]" }),
                        " ",
                        d.city,
                      ],
                    }),
                    h.jsx("ul", {
                      className:
                        "text-gray-700 list-disc list-inside space-y-1",
                      children: d.services.map((p, g) =>
                        h.jsx("li", { children: p }, g),
                      ),
                    }),
                  ],
                },
                d.city,
              ),
            ),
          }),
        }),
        h.jsxs("div", {
          className: "flex justify-center gap-4 mt-12",
          children: [
            t * 2 < Iu.length &&
              h.jsx("button", {
                onClick: o,
                className:
                  "px-6 py-3 cursor-pointer rounded-full bg-[#C62828] text-white font-semibold hover:bg-red-700 transition",
                children: "Show More",
              }),
            t > 3 &&
              h.jsx("button", {
                onClick: c,
                className:
                  "px-6 py-3 cursor-pointer rounded-full bg-gray-200 text-black font-semibold hover:bg-gray-300 transition",
                children: "Show Less",
              }),
          ],
        }),
      ],
    }),
  });
}
const XT = () =>
    h.jsxs(h.Fragment, {
      children: [
        h.jsx(GT, {}),
        h.jsx(tT, {}),
        h.jsx(TT, {}),
        h.jsx(fT, {}),
        h.jsx(yT, {}),
        h.jsx(qT, {}),
        h.jsx(bT, {}),
        h.jsx(IT, {}),
        h.jsx(xf, {}),
      ],
    }),
  FT = "https://www.gkpackers.in/assets/gklogo-B7msU4o5.png";
function KT() {
  const [t, i] = A.useState(!1),
    [s, r] = A.useState(!1),
    [o, c] = A.useState(!1),
    d = [
      { name: "HOME", path: "", icon: h.jsx(nT, {}) },
      { name: "ABOUT", path: "about", icon: h.jsx(aT, {}) },
      { name: "SERVICES", dropdown: !0, icon: h.jsx(Xg, {}) },
      { name: "SERVICES AREA", path: "service-area", icon: h.jsx(Xg, {}) },
      { name: "GALLERY", path: "gallery", icon: h.jsx(iT, {}) },
      { name: "CONTACT", path: "contact", icon: h.jsx(rT, {}) },
    ],
    m = [
      { title: "Relocation Services", slug: "relocation-services" },
      { title: "Transportation Services", slug: "transportation-services" },
      { title: "Loading Services", slug: "loading-services" },
      { title: "Packaging Services", slug: "packaging-services" },
      { title: "Local Shifting Services", slug: "local-shifting-services" },
      { title: "Project Cargo Service", slug: "project-cargo-service" },
      { title: "Risk Management Services", slug: "risk-management-services" },
      { title: "Goods Warehousing Service", slug: "goods-warehousing-service" },
    ];
  return h.jsxs(h.Fragment, {
    children: [
      h.jsxs("div", {
        className:
          "w-full bg-[#1B2A41] text-[#F9F9F9] text-xs py-2 px-4 hidden md:flex justify-between items-center font-[Poppins] tracking-wide",
        children: [
          h.jsxs("div", {
            className: "flex items-center gap-4 flex-wrap",
            children: [
              h.jsxs("a", {
                href: "mailto:gkpackers@gmail.com",
                className:
                  "flex items-center gap-1 hover:text-[#C62828] transition duration-200",
                children: [h.jsx(Cl, {}), " gkpackers@gmail.com"],
              }),
              h.jsxs("a", {
                href: "mailto:Info@gkpackers.in",
                className:
                  "flex items-center gap-1 hover:text-[#C62828] transition duration-200",
                children: [h.jsx(Cl, {}), " Info@gkpackers.in"],
              }),
            ],
          }),
          h.jsxs("div", {
            className: "flex items-center gap-4 flex-wrap",
            children: [
              h.jsxs("a", {
                href: "tel:+917440223233",
                className:
                  "flex items-center gap-1 hover:text-[#C62828] transition duration-200",
                children: [h.jsx(Kg, {}), " +91 7440223233"],
              }),
              
                 h.jsxs("a", {
                href: "tel:+919009078333",
                className:
                  "flex items-center gap-1 hover:text-[#C62828] transition duration-200",
                children: [h.jsx(Kg, {}), " +91 9009078333"],
              }),
              
              h.jsx("span", { children: "GST No: 23AEBPT8935L1Z0" }),
              h.jsx("span", { children: "UDYAM-MP-23-0026241" }),
            ],
          }),
        ],
      }),
      h.jsx("nav", {
        className: "w-full bg-[#FAFAF0] shadow-md z-50 relative font-[Poppins]",
        children: h.jsxs("div", {
          className:
            "max-w-7xl mx-auto px-4 py-3 flex justify-between items-center",
          children: [
            h.jsx(Ie, {
              to: "/",
              onClick: () => i(!1),
              children: h.jsx("img", {
                src: FT,
                alt: "G.K Relocation Logo",
                className: "h-14 w-auto object-contain",
                onError: (p) => {
                  p.currentTarget.onerror = null;
                  p.currentTarget.src = "/assets/logo1-DYwIiweT.jpg";
                },
              }),
            }),
            h.jsx("div", {
              className:
                "hidden md:flex gap-6 items-center font-light text-[#1B2A41] relative",
              children: d.map((p, g) =>
                p.dropdown
                  ? h.jsxs(
                      "div",
                      {
                        className: "relative",
                        children: [
                          h.jsxs("button", {
                            onClick: () => r(!s),
                            className:
                              "flex items-center gap-1 hover:text-[#C62828] transition duration-300",
                            children: [p.icon, " ", p.name, " ", h.jsx(Fg, {})],
                          }),
                          s &&
                            h.jsx("div", {
                              className:
                                "absolute top-full left-0 w-64 mt-2 bg-white border shadow-lg rounded-md z-50",
                              children: m.map((v, y) =>
                                h.jsx(
                                  Ie,
                                  {
                                    to: `/services/${v.slug}`,
                                    className:
                                      "block px-4 py-2 text-sm text-[#1B2A41] hover:bg-[#F5F5F5] hover:text-[#C62828]",
                                    onClick: () => r(!1),
                                    children: v.title,
                                  },
                                  y,
                                ),
                              ),
                            }),
                        ],
                      },
                      g,
                    )
                  : h.jsxs(
                      Ie,
                      {
                        to: `/${p.path}`,
                        className: "relative group flex items-center gap-1",
                        children: [
                          h.jsxs("span", {
                            className:
                              "group-hover:text-[#C62828] transition-all duration-300 flex items-center gap-1",
                            children: [p.icon, " ", p.name],
                          }),
                          h.jsx("span", {
                            className:
                              "absolute bottom-[-4px] left-0 w-0 h-[2px] bg-[#C62828] group-hover:w-full transition-all duration-300",
                          }),
                        ],
                      },
                      g,
                    ),
              ),
            }),
            h.jsx("div", {
              className: "hidden md:flex",
              children: h.jsx(Ie, {
                to: "/contact",
                className:
                  "bg-[#C62828] hover:bg-[#98131f] text-white text-sm font-semibold px-6 py-2 rounded-full shadow-lg transition ring-2 ring-[#C62828]/40 hover:ring-[#C62828]",
                children: "Enquire Now",
              }),
            }),
            h.jsx("div", {
              className: "md:hidden text-3xl text-[#1B2A41] cursor-pointer",
              onClick: () => i(!0),
              children: h.jsx(sT, {}),
            }),
          ],
        }),
      }),
      h.jsxs("div", {
        className: `fixed top-0 right-0 w-72 h-full bg-[#FAFAF0] z-[100] transform transition-transform duration-300 ease-in-out ${t ? "translate-x-0" : "translate-x-full"} shadow-xl flex flex-col py-8 px-6 font-[Poppins]`,
        children: [
          h.jsx("div", {
            className:
              "absolute top-4 right-4 text-2xl text-[#C62828] cursor-pointer",
            children: h.jsx(uT, { onClick: () => i(!1) }),
          }),
          h.jsxs("nav", {
            className:
              "flex flex-col gap-4 text-[#1B2A41] font-semibold mt-6 text-lg",
            children: [
              d.map((p, g) =>
                p.dropdown
                  ? h.jsxs(
                      "div",
                      {
                        children: [
                          h.jsxs("button", {
                            onClick: () => c(!o),
                            className:
                              "flex items-center gap-2 hover:text-[#C62828] transition-all duration-300",
                            children: [p.icon, " ", p.name, " ", h.jsx(Fg, {})],
                          }),
                          o &&
                            h.jsx("div", {
                              className:
                                "ml-5 mt-2 flex flex-col gap-1 text-sm",
                              children: m.map((v, y) =>
                                h.jsx(
                                  Ie,
                                  {
                                    to: `/services/${v.slug}`,
                                    onClick: () => {
                                      (c(!1), i(!1));
                                    },
                                    className: "hover:text-[#C62828]",
                                    children: v.title,
                                  },
                                  y,
                                ),
                              ),
                            }),
                        ],
                      },
                      g,
                    )
                  : h.jsxs(
                      Ie,
                      {
                        to: `/${p.path}`,
                        onClick: () => i(!1),
                        className:
                          "hover:text-[#C62828] transition-all duration-300 flex items-center gap-2",
                        children: [p.icon, " ", p.name],
                      },
                      g,
                    ),
              ),
              h.jsx(Ie, {
                to: "/contact",
                onClick: () => i(!1),
                className:
                  "mt-6 bg-[#C62828] hover:bg-[#98131f] text-white text-sm font-semibold px-5 py-2 rounded-full text-center shadow-md transition ring-2 ring-[#C62828]/40 hover:ring-[#C62828]",
                children: "Enquire Now",
              }),
              h.jsxs("div", {
                className: "flex flex-col gap-2 text-xs mt-8 text-[#1B2A41]",
                children: [
                  h.jsxs("a", {
                    href: "mailto:gkpackers@gmail.com",
                    className: "flex items-center gap-1 hover:text-[#C62828]",
                    children: [h.jsx(Cl, {}), " gkpackers@gmail.com"],
                  }),
                  h.jsxs("a", {
                    href: "mailto:Info@gkpackers.in",
                    className: "flex items-center gap-1 hover:text-[#C62828]",
                    children: [h.jsx(Cl, {}), " Info@gkpackers.in"],
                  }),
                  h.jsxs("a", {
                    href: "tel:+917440223233",
                    className: "flex items-center gap-1 hover:text-[#C62828]",
                    children: [h.jsx(Kg, {}), " +91 7440223233"],
                  }),

                    h.jsxs("a", {
                    href: "tel:+919009078333",
                    className: "flex items-center gap-1 hover:text-[#C62828]",
                    children: [h.jsx(Kg, {}), " +91 9009078333"],
                  }),
                  h.jsx("span", {
                    className: "mt-1",
                    children: "GST No: 23AEBPT8935L1Z0",
                  }),
                  h.jsx("span", { children: "UDYAM-MP-23-0026241" }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
var Md = new Map(),
  Nl = new WeakMap(),
  Jg = 0,
  ZT = void 0;
function QT(t) {
  return t
    ? (Nl.has(t) || ((Jg += 1), Nl.set(t, Jg.toString())), Nl.get(t))
    : "0";
}
function WT(t) {
  return Object.keys(t)
    .sort()
    .filter((i) => t[i] !== void 0)
    .map((i) => `${i}_${i === "root" ? QT(t.root) : t[i]}`)
    .toString();
}
function $T(t) {
  const i = WT(t);
  let s = Md.get(i);
  if (!s) {
    const r = new Map();
    let o;
    const c = new IntersectionObserver((d) => {
      d.forEach((m) => {
        var p;
        const g = m.isIntersecting && o.some((v) => m.intersectionRatio >= v);
        (t.trackVisibility && typeof m.isVisible > "u" && (m.isVisible = g),
          (p = r.get(m.target)) == null ||
            p.forEach((v) => {
              v(g, m);
            }));
      });
    }, t);
    ((o =
      c.thresholds ||
      (Array.isArray(t.threshold) ? t.threshold : [t.threshold || 0])),
      (s = { id: i, observer: c, elements: r }),
      Md.set(i, s));
  }
  return s;
}
function JT(t, i, s = {}, r = ZT) {
  if (typeof window.IntersectionObserver > "u" && r !== void 0) {
    const p = t.getBoundingClientRect();
    return (
      i(r, {
        isIntersecting: r,
        target: t,
        intersectionRatio: typeof s.threshold == "number" ? s.threshold : 0,
        time: 0,
        boundingClientRect: p,
        intersectionRect: p,
        rootBounds: p,
      }),
      () => {}
    );
  }
  const { id: o, observer: c, elements: d } = $T(s),
    m = d.get(t) || [];
  return (
    d.has(t) || d.set(t, m),
    m.push(i),
    c.observe(t),
    function () {
      (m.splice(m.indexOf(i), 1),
        m.length === 0 && (d.delete(t), c.unobserve(t)),
        d.size === 0 && (c.disconnect(), Md.delete(o)));
    }
  );
}
function eM({
  threshold: t,
  delay: i,
  trackVisibility: s,
  rootMargin: r,
  root: o,
  triggerOnce: c,
  skip: d,
  initialInView: m,
  fallbackInView: p,
  onChange: g,
} = {}) {
  var v;
  const [y, b] = A.useState(null),
    T = A.useRef(g),
    [S, C] = A.useState({ inView: !!m, entry: void 0 });
  ((T.current = g),
    A.useEffect(() => {
      if (d || !y) return;
      let R;
      return (
        (R = JT(
          y,
          (U, z) => {
            (C({ inView: U, entry: z }),
              T.current && T.current(U, z),
              z.isIntersecting && c && R && (R(), (R = void 0)));
          },
          {
            root: o,
            rootMargin: r,
            threshold: t,
            trackVisibility: s,
            delay: i,
          },
          p,
        )),
        () => {
          R && R();
        }
      );
    }, [Array.isArray(t) ? t.toString() : t, y, o, r, c, d, s, p, i]));
  const O = (v = S.entry) == null ? void 0 : v.target,
    M = A.useRef(void 0);
  !y &&
    O &&
    !c &&
    !d &&
    M.current !== O &&
    ((M.current = O), C({ inView: !!m, entry: void 0 }));
  const D = [b, S.inView, S.entry];
  return ((D.ref = D[0]), (D.inView = D[1]), (D.entry = D[2]), D);
}
function tM() {
  const [t, i] = A.useState(() =>
    parseInt(localStorage.getItem("visitor-count") || "8798"),
  );
  return (
    A.useEffect(() => {
      const s = t + 1;
      (localStorage.setItem("visitor-count", s.toString()), i(s));
    }, []),
    h.jsxs("div", {
      className: "text-black text-sm md:text-base font-medium text-center mx-2",
      children: [
        "Visitor Count:",
        " ",
        h.jsx("span", {
          className: "text-red-800 font-semibold",
          children: t.toLocaleString(),
        }),
      ],
    })
  );
}
const nM = () => (
    A.useEffect(() => {
      if (!document.querySelector("#google-translate-script")) {
        const t = document.createElement("script");
        ((t.id = "google-translate-script"),
          (t.src =
            "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"),
          (t.async = !0),
          document.body.appendChild(t));
      }
      ((window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          { pageLanguage: "en", autoDisplay: !1 },
          "google_translate_element",
        );
      }),
        window.google &&
          window.google.translate &&
          window.googleTranslateElementInit());
    }, []),
    h.jsx("div", {
      id: "google_translate_element",
      className:
        "bg-white text-black px-2 py-1 rounded shadow-sm border border-gray-200 w-50 mx-auto mt-4 text-xs",
      style: { minHeight: "30px" },
    })
  ),
  iM = "https://www.gkpackers.in/assets/footer3-BrGFlAQZ.avif",
  aM = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
function sM() {
  const t = S6(),
    [i, s] = eM({ threshold: 0.2 });
  return (
    A.useEffect(() => {
      t.start(s ? "visible" : "hidden");
    }, [s, t]),
    h.jsxs(oe.footer, {
      ref: i,
      variants: aM,
      initial: "hidden",
      animate: t,
      className:
        "relative bg-cover bg-center bg-no-repeat text-black pt-20 pb-10 px-6 md:px-16 overflow-hidden font-sans font-semibold",
      style: { backgroundImage: `url(${iM})` },
      children: [
        h.jsx("div", { className: "absolute inset-0 z-0" }),
        h.jsx("div", {
          className:
            "absolute -top-20 left-[-100px] w-[300px] h-[300px] bg-[#C62828]/10 blur-[130px] opacity-20 rounded-full z-0",
        }),
        h.jsx("div", {
          className:
            "absolute -bottom-20 right-[-100px] w-[300px] h-[300px] bg-[#C62828]/10 blur-[150px] opacity-20 rounded-full z-0",
        }),
        h.jsxs("div", {
          className:
            "relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 text-sm",
          children: [
            h.jsxs("div", {
              className: "flex flex-col space-y-1",
              children: [
                h.jsx("h4", {
                  className: "font-bold mb-2 text-3xl text-[#C62828]",
                  children: "About Us",
                }),
                h.jsx("p", {
                  className: "leading-relaxed text-black",
                  children:
                    "Gurukirpa Relocation Packers and Movers has been a trusted name since 1999, offering secure and professional relocation services across India with care and reliability.",
                }),
                h.jsx("div", {
                  className: "mt-4",
                  children: h.jsx("a", {
                    href: "#",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "inline-block px-4 py-2 border border-[#C62828] text-[#C62828] rounded hover:bg-white hover:text-black transition duration-300 text-sm font-medium",
                    children: "Find us on Google",
                  }),
                }),
              ],
            }),
            h.jsxs("div", {
              children: [
                h.jsx("h4", {
                  className: "font-bold text-2xl mb-4 text-[#C62828]",
                  children: "Page Links",
                }),
                h.jsx("ul", {
                  className: "space-y-2 text-black",
                  children: [
                    ["Home", "/", h.jsx(Vs, {})],
                    ["About Us", "/about", h.jsx(q6, {})],
                    ["Our Service", "/services", h.jsx(Z6, {})],
                    ["Gallery", "/gallery", h.jsx(G6, {})],
                    ["Contact Us", "/contact", h.jsx(Sd, {})],
                  ].map(([r, o, c], d) =>
                    h.jsx(
                      "li",
                      {
                        children: h.jsxs(Ie, {
                          to: o,
                          className:
                            "flex items-center gap-2 hover:text-[#C62828] transition duration-300",
                          children: [c, " ", r],
                        }),
                      },
                      d,
                    ),
                  ),
                }),
                h.jsx("h4", {
                  className: "mt-6 font-bold text-2xl text-[#C62828]",
                  children: "Emails",
                }),
                h.jsx("ul", {
                  className: "mt-2 space-y-2 text-black",
                  children: [
                    "Info@gkpackers.in",
                    "gkpackers@gmail.com",
                    "helpgurukriparelocation@gmail.com",
                  ].map((r, o) =>
                    h.jsx(
                      "li",
                      {
                        children: h.jsxs("a", {
                          href: `mailto:${r}`,
                          className:
                            "flex items-center space-x-2 hover:text-[#C62828] transition duration-300",
                          children: [
                            h.jsx(_6, { className: "text-[#C62828]" }),
                            h.jsx("span", { children: r }),
                          ],
                        }),
                      },
                      o,
                    ),
                  ),
                }),
              ],
            }),
            h.jsxs("div", {
              children: [
                h.jsx("h4", {
                  className: "font-bold text-2xl mb-4 text-[#C62828]",
                  children: "Quick Links",
                }),
                h.jsxs("ul", {
                  className: "space-y-2 text-black",
                  children: [
                    h.jsx("li", {
                      children: h.jsx(Ie, {
                        to: "/certificates",
                        className:
                          "hover:text-[#C62828] transition duration-300",
                        children: "Our Certificates",
                      }),
                    }),
                    h.jsx("li", {
                      children: h.jsx(Ie, {
                        to: "/disclaimer",
                        className:
                          "hover:text-[#C62828] transition duration-300",
                        children: "Disclaimer",
                      }),
                    }),
                    h.jsx("li", {
                      children: h.jsx(Ie, {
                        to: "/privacy-policy",
                        className:
                          "hover:text-[#C62828] transition duration-300",
                        children: "Privacy Policy",
                      }),
                    }),
                  ],
                }),
                h.jsxs("div", {
                  className: "mt-8",
                  children: [
                    h.jsx("h4", {
                      className: "font-bold text-2xl text-[#C62828] mb-4",
                      children: "Phone",
                    }),
                    h.jsx("ul", {
                      className: "space-y-2 text-black",
                      children: [{ number: "+91 7440223233" }].map((r, o) =>
                        h.jsx(
                          "li",
                          {
                            children: h.jsxs("a", {
                              href: `tel:${r.number.replace(/\s+/g, "")}`,
                              className:
                                "flex items-center gap-2 hover:text-[#C62828] transition",
                              children: [
                                h.jsx(Sd, { className: "text-[#C62828]" }),
                                r.number,
                              ],
                            }),
                          },
                          o,
                        ),
                      ),
                    }),


                                       h.jsx("ul", {
                      className: "space-y-2 text-black",
                      children: [{ number: "+91 9009078333" }].map((r, o) =>
                        h.jsx(
                          "li",
                          {
                            children: h.jsxs("a", {
                              href: `tel:${r.number.replace(/\s+/g, "")}`,
                              className:
                                "flex items-center gap-2 hover:text-[#C62828] transition",
                              children: [
                                h.jsx(Sd, { className: "text-[#C62828]" }),
                                r.number,
                              ],
                            }),
                          },
                          o,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            }),
            h.jsxs("div", {
              children: [
                h.jsx("h4", {
                  className: "font-bold text-2xl mb-4 text-[#C62828]",
                  children: "Contact Info",
                }),
                h.jsxs("address", {
                  className: "not-italic leading-relaxed mb-4 text-black",
                  children: [
                    "Shop No. 75/1 Ground Floor, Lasudia Mori,",
                    h.jsx("br", {}),
                    "Opposite Teja Ji Maharaz Temple,",
                    h.jsx("br", {}),
                    "Talab Road, Dewas Naka,",
                    h.jsx("br", {}),
                    "Indore, Madhya Pradesh 453771, India",
                  ],
                }),
                h.jsxs("p", {
                  className: "text-black",
                  children: [
                    "GST No: 23AEBPT8935L1Z0",
                    h.jsx("br", {}),
                    "UDYAM-MP-23-0026241",
                  ],
                }),
                h.jsx("div", {
                  className: "mb-4 flex justify-center items-center mt-4",
                  children: h.jsx("div", { children: h.jsx(nM, {}) }),
                }),
                h.jsx("div", {
                  className: "mt-6 flex space-x-4",
                  children: [ry, sy, P6, X6].map((r, o) =>
                    h.jsx(
                      "a",
                      {
                        href: "#",
                        className: "text-[#C62828] hover:text-black transition",
                        children: h.jsx(r, { size: 20 }),
                      },
                      o,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
        h.jsxs("section", {
          className: "relative z-10 mt-10 pt-6 border-t border-gray-300",
          children: [
            h.jsx("h4", {
              className: "font-bold text-2xl text-[#C62828] mb-3",
              children: "Packers & Movers Service Locations in Madhya Pradesh",
            }),
            h.jsx("p", {
              className: "text-sm text-gray-800 font-medium mb-6 leading-relaxed",
              children:
                "Looking for reliable Packers and Movers near me? Gurukirpa Relocation delivers trusted Packers and Movers in Madhya Pradesh across major cities including Packers and Movers Indore, Packers and Movers Bhopal, Packers and Movers Gwalior, Packers and Movers Jabalpur, Packers and Movers Ujjain, and Packers and Movers Dewas throughout our Packers and Movers Madhya Pradesh service network.",
            }),
            h.jsx("ul", {
              className:
                "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-sm text-gray-900 font-medium",
              children: [
                "Packers & Movers Indore Madhya Pradesh",
                "Packers & Movers Khargone Madhya Pradesh",
                "Packers & Movers Khandwa Madhya Pradesh",
                "Packers & Movers Harda Madhya Pradesh",
                "Packers & Movers Ujjain Madhya Pradesh",
                "Packers & Movers Burhanpur Madhya Pradesh",
                "Packers & Movers Barwani Madhya Pradesh",
                "Packers & Movers Nepanagar Madhya Pradesh",
                "Packers & Movers Sanawad Madhya Pradesh",
                "Packers & Movers Jhabua Madhya Pradesh",
                "Packers & Movers Neemuch Madhya Pradesh",
                "Packers & Movers Mandsaur Madhya Pradesh",
                "Packers & Movers Ratlam Madhya Pradesh",
                "Packers & Movers Nagda Madhya Pradesh",
                "Packers & Movers Manawar Madhya Pradesh",
                "Packers & Movers Kukshi Madhya Pradesh",
                "Packers & Movers Alirajpur Madhya Pradesh",
                "Packers & Movers Dewas Madhya Pradesh",
                "Packers & Movers Sehore Madhya Pradesh",
                "Packers & Movers Ashta Madhya Pradesh",
                "Packers & Movers Shajapur Madhya Pradesh",
                "Packers & Movers Bhopal Madhya Pradesh",
                "Packers & Movers Gwalior Madhya Pradesh",
                "Packers & Movers Guna Madhya Pradesh",
                "Packers & Movers Shivpuri Madhya Pradesh",
                "Packers & Movers Ashok Nagar Madhya Pradesh",
                "Packers & Movers Sagar Madhya Pradesh",
                "Packers & Movers Tikamgarh Madhya Pradesh",
                "Packers & Movers Chatarpur Madhya Pradesh",
                "Packers & Movers Jabalpur Madhya Pradesh",
                "Packers & Movers Pipariya Madhya Pradesh",
                "Packers & Movers Gadarwara Madhya Pradesh",
                "Packers & Movers Narsinghpur Madhya Pradesh",
                "Packers & Movers Narmadapuram Madhya Pradesh",
                "Packers & Movers Itarsi Madhya Pradesh",
                "Packers & Movers Rewa Madhya Pradesh",
                "Packers & Movers Satna Madhya Pradesh",
                "Packers & Movers Katni Madhya Pradesh",
                "Packers & Movers Singrauli Madhya Pradesh",
                "Packers & Movers Rajgarh Madhya Pradesh",
                "Packers & Movers Biaora Madhya Pradesh",
                "Packers & Movers Petlawad Madhya Pradesh",
                "Packers & Movers Kareli Madhya Pradesh",
                "Packers & Movers Chindwara Madhya Pradesh",
                "Packers & Movers Vidisha Madhya Pradesh",
                "Packers & Movers Betul Madhya Pradesh",
                "Packers & Movers Agar Malwa Madhya Pradesh",
                "Packers & Movers Datia Madhya Pradesh",
                "Packers & Movers Maihar Madhya Pradesh",
                "Packers & Movers Sidhi Madhya Pradesh",
                "Packers & Movers Dhar Madhya Pradesh",
                "Packers & Movers Pithampur Madhya Pradesh",
                "Packers & Movers Mhow Madhya Pradesh",
                "Packers & Movers Sanwer Madhya Pradesh",
                "Packers & Movers Manasa Madhya Pradesh",
                "Packers & Movers Vijay nagar Gwalior Madhya Pradesh",
                "Packers & Movers Talavali Chanda Gwalior Madhya Pradesh",
                "Packers & Movers Nipaniya Gwalior Madhya Pradesh",
                "Packers & Movers Pipliya kumar Madhya Pradesh",
                "Packers & Movers Schhem No 54 Madhya Pradesh",
                "Packers & Movers Scheme No 114 Madhya Pradesh",
                "Packers & Movers Scheme No 78 Madhya Pradesh",
                "Packers & Movers Mangaliya Madhya Pradesh",
                "Packers & Movers Mahalaxmi Nagar Madhya Pradesh",
                "Packers & Movers Scheme No 74 C Madhya Pradesh",
                "Packers & Movers RatlamMadhya Pradesh",
                "Packers & Movers Khajrana Madhya Pradesh",
                "Packers & Movers Dhar Madhya Pradesh",
              ].map((r, o) =>
                h.jsx(
                  "li",
                  {
                    className: "hover:text-[#C62828] transition duration-300",
                    children: r,
                  },
                  o,
                ),
              ),
            }),
          ],
        }),
        h.jsxs("div", {
          className:
            "mt-10 text-center text-xs text-black border-t border-gray-700 pt-6 space-y-2 relative z-10",
          children: [
            h.jsx(tM, {}),
            h.jsxs("p", {
              children: [
                "© ",
                new Date().getFullYear(),
                " Gurukirpa Relocation Packers and Movers. All rights reserved.",
              ],
            }),
            h.jsxs("p", {
              children: [
                "Designed by",
                " ",
                h.jsx("a", {
                  href: "https://webworldhub.co.in",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "font-semibold hover:text-black transition",
                  children: "Web World Hub",
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
const rM = () =>
    h.jsx("section", {
      className:
        "min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-[#f9f9f9] via-[#f5f0ee] to-[#e8ded6] px-6 py-16",
      children: h.jsxs(oe.div, {
        className:
          "text-center max-w-xl bg-white rounded-3xl shadow-2xl p-10 border border-red-200 relative z-10",
        initial: { opacity: 0, y: 40 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 },
        children: [
          h.jsx("div", {
            className: "text-red-600 text-6xl mb-4 flex justify-center",
            children: h.jsx(H6, {}),
          }),
          h.jsx("h1", {
            className: "text-5xl font-extrabold text-[#8B0000] mb-4",
            children: "404",
          }),
          h.jsx("p", {
            className: "text-xl text-gray-700 mb-2 font-semibold",
            children: "Page Not Found",
          }),
          h.jsx("p", {
            className: "text-sm text-gray-500 mb-6",
            children:
              "The page you're looking for doesn't exist or has been moved.",
          }),
          h.jsx(Ie, {
            to: "/",
            className:
              "inline-block bg-[#3CB371] text-white px-6 py-3 rounded-full text-sm font-semibold shadow-md hover:bg-[#2e9e5b] transition",
            children: "Go to Homepage",
          }),
        ],
      }),
    }),
  py = "https://www.gkpackers.in/assets/h2-B20zbgYw.avif";
function lM(t) {
  return de({
    attr: { viewBox: "0 0 512 512" },
    child: [
      {
        tag: "path",
        attr: {
          d: "m289.94 256 95-95A24 24 0 0 0 351 127l-95 95-95-95a24 24 0 0 0-34 34l95 95-95 95a24 24 0 1 0 34 34l95-95 95 95a24 24 0 0 0 34-34z",
        },
        child: [],
      },
    ],
  })(t);
}
const oM = () => {
    const [t, i] = A.useState(!1);
    return h.jsxs("section", {
      className:
        "w-full bg-[#f9f9f9] py-20 font-[Poppins] relative overflow-hidden",
      children: [
        h.jsx("svg", {
          className:
            "absolute left-[-150px] top-[50px] w-[500px] h-[500px] opacity-10 z-0",
          viewBox: "0 0 200 200",
          xmlns: "http://www.w3.org/2000/svg",
          children: h.jsx("path", {
            fill: "#C62828",
            d: "M43.4,-59.4C57.6,-48.3,71.2,-36.1,76.6,-20.7C81.9,-5.3,79,13.3,70.6,27.3C62.1,41.3,48.2,50.7,34.7,58.2C21.2,65.7,10.6,71.2,-1.3,73C-13.2,74.9,-26.4,73.1,-40.2,66.1C-54,59.1,-68.3,46.8,-72.3,32.1C-76.3,17.4,-70,-0.7,-63.7,-16.6C-57.4,-32.6,-51,-46.5,-40.3,-58.6C-29.7,-70.6,-14.8,-80.9,0.8,-82.1C16.4,-83.3,32.7,-75.4,43.4,-59.4Z",
            transform: "translate(100 100)",
          }),
        }),
        h.jsxs("div", {
          className:
            "max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10",
          children: [
            h.jsxs(oe.div, {
              initial: { opacity: 0, x: -40 },
              whileInView: { opacity: 1, x: 0 },
              transition: { duration: 0.6 },
              viewport: { once: !0 },
              children: [
                h.jsx("p", {
                  className:
                    "text-sm uppercase tracking-widest text-[#C62828] mb-2 font-semibold",
                  children: "About Gurukirpa Relocation",
                }),
                h.jsx("h2", {
                  className:
                    "text-4xl md:text-5xl font-bold text-black mb-4 leading-tight",
                  children: "Our Story",
                }),
                h.jsx("blockquote", {
                  className:
                    "text-[#C62828] italic text-lg mb-6 border-l-4 pl-4 border-[#C62828]",
                  children:
                    "“Since 1999, we've moved not just belongings, but trust.”",
                }),
                h.jsxs("p", {
                  className: "text-gray-700 mb-4",
                  children: [
                    h.jsx("span", {
                      className: "font-semibold text-black",
                      children: "Gurukirpa Relocation",
                    }),
                    " was founded with a mission to make every move seamless and stress-free. From humble beginnings to a nationwide network, we've always placed your belongings and peace of mind first.",
                  ],
                }),
                h.jsx("p", {
                  className: "text-gray-700 mb-6",
                  children:
                    "Whether it's a local shift or a cross-country relocation, our expert team ensures efficiency, safety, and care. We’re not just movers — we’re your moving partners.",
                }),
                h.jsx("button", {
                  onClick: () => i(!0),
                  className:
                    "bg-[#C62828] text-white px-6 py-3 rounded-full shadow-md hover:bg-black transition-transform hover:scale-105 duration-300",
                  children: "Learn More",
                }),
              ],
            }),
            h.jsx(oe.div, {
              initial: { opacity: 0, x: 40 },
              whileInView: { opacity: 1, x: 0 },
              transition: { duration: 0.6, delay: 0.2 },
              viewport: { once: !0 },
              className:
                "relative border-4 border-[#C62828] rounded-3xl p-2 shadow-xl",
              children: h.jsx("img", {
                src: py,
                alt: "Gurukirpa Relocation Story",
                className: "rounded-2xl object-cover w-full h-full",
              }),
            }),
          ],
        }),
        h.jsx(Rn, {
          children:
            t &&
            h.jsxs(h.Fragment, {
              children: [
                h.jsx(oe.div, {
                  className: "fixed inset-0 bg-black bg-opacity-50 z-40",
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  exit: { opacity: 0 },
                  onClick: () => i(!1),
                }),
                h.jsx(oe.div, {
                  className:
                    "fixed inset-0 z-50 flex items-center justify-center p-4",
                  initial: { opacity: 0, y: -30 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: -30 },
                  children: h.jsxs("div", {
                    className:
                      "bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 relative",
                    children: [
                      h.jsx("button", {
                        className:
                          "absolute top-4 right-4 text-2xl text-gray-500 hover:text-[#C62828] transition",
                        onClick: () => i(!1),
                        children: h.jsx(lM, {}),
                      }),
                      h.jsx("h3", {
                        className: "text-2xl font-bold text-[#C62828] mb-4",
                        children: "More About Our Journey",
                      }),
                      h.jsx("p", {
                        className: "text-gray-700 mb-4",
                        children:
                          "Since 1999, Gurukirpa Relocation has grown into one of India’s most trusted moving brands, handling over 3,000 successful relocations with a reputation built on professionalism, integrity, and care.",
                      }),
                      h.jsx("p", {
                        className: "text-gray-700 mb-4",
                        children:
                          "Our staff is trained, our vehicles are GPS-enabled, and our packing standards meet international benchmarks — ensuring your move is handled with the utmost care.",
                      }),
                      h.jsx("p", {
                        className: "text-gray-700",
                        children:
                          "From city-to-city moves to corporate relocations, we're driven by a single mission: to move your world effortlessly.",
                      }),
                    ],
                  }),
                }),
              ],
            }),
        }),
      ],
    });
  },
  Rl = [
    {
      name: "Rajesh Yadav",
      date: "12 Jan, 2023",
      rating: "4.8",
      image: "https://randomuser.me/api/portraits/men/5.jpg",
      review:
        "Gurukirpa Relocation made our shifting experience smooth and reliable. Their attention to detail was truly exceptional.",
    },
    {
      name: "Neha Shukla",
      date: "5 Feb, 2023",
      rating: "4.9",
      image: "https://randomuser.me/api/portraits/women/6.jpg",
      review:
        "From packing to delivery, the team was professional and responsive. Highly recommend them for stress-free relocation!",
    },
    {
      name: "Vikram Singh",
      date: "20 Mar, 2023",
      rating: "5.0",
      image: "https://randomuser.me/api/portraits/men/7.jpg",
      review:
        "We trust Gurukirpa for all our office relocations. On time, efficient, and very careful with goods.",
    },
    {
      name: "Priyanka Verma",
      date: "8 Apr, 2023",
      rating: "4.7",
      image: "https://randomuser.me/api/portraits/women/8.jpg",
      review:
        "I was amazed by the professionalism. They made the whole moving process feel effortless.",
    },
    {
      name: "Amit Tiwari",
      date: "15 May, 2023",
      rating: "4.9",
      image: "https://randomuser.me/api/portraits/men/9.jpg",
      review:
        "Consistently dependable service. They treat every item with care and precision.",
    },
  ],
  cM = () => {
    const [t, i] = A.useState(0);
    return (
      A.useEffect(() => {
        const s = setInterval(() => {
          i((r) => (r + 1) % Rl.length);
        }, 4e3);
        return () => clearInterval(s);
      }, []),
      h.jsxs("section", {
        className:
          "relative py-10 px-6 overflow-hidden text-white font-[Poppins]",
        children: [
          h.jsx("svg", {
            className:
              "absolute top-[-120px] right-[-120px] w-[400px] h-[400px] opacity-10 z-0",
            viewBox: "0 0 600 600",
            xmlns: "http://www.w3.org/2000/svg",
            children: h.jsx("circle", {
              cx: "300",
              cy: "300",
              r: "250",
              stroke: "#C62828",
              strokeWidth: "40",
              fill: "none",
            }),
          }),
          h.jsxs("div", {
            className: "max-w-6xl mx-auto relative z-10",
            children: [
              h.jsxs("h2", {
                className:
                  "text-3xl md:text-4xl font-bold  text-black mb-12 border-l-4 border-[#C62828] pl-4",
                children: [
                  "What Our Clients Say ",
                  h.jsx("span", {
                    className: "block text-[#C62828]",
                    children: "Gurukirpa Relocation",
                  }),
                ],
              }),
              h.jsxs("div", {
                className: "flex flex-col md:flex-row gap-10",
                children: [
                  h.jsx("div", {
                    className: "w-full md:w-1/2 space-y-8",
                    children: Rl.map((s, r) =>
                      h.jsxs(
                        "div",
                        {
                          className: `flex items-center gap-4 transition-all duration-500 ${r === t ? "opacity-100 scale-105" : "opacity-40 scale-95"}`,
                          children: [
                            h.jsx("img", {
                              src: s.image,
                              alt: s.name,
                              className:
                                "w-14 h-14 rounded-full border-2 border-gray-500",
                            }),
                            h.jsxs("div", {
                              children: [
                                h.jsx("p", {
                                  className: "font-semibold text-black",
                                  children: s.name,
                                }),
                                h.jsxs("div", {
                                  className:
                                    "flex items-center text-sm text-gray-800",
                                  children: [
                                    h.jsx(OT, {
                                      className: "text-[#C62828] w-4 h-4 mr-1",
                                    }),
                                    s.rating,
                                    " on ",
                                    s.date,
                                  ],
                                }),
                              ],
                            }),
                          ],
                        },
                        r,
                      ),
                    ),
                  }),
                  h.jsxs("div", {
                    className: "w-full md:w-1/2 relative flex flex-col gap-6",
                    children: [
                      h.jsx("p", {
                        className:
                          "text-lg sm:text-xl font-semibold italic text-gray-700 leading-snug border-l-4 border-[#C62828] pl-4",
                        children:
                          "“Excellence in motion — where every move matters.”",
                      }),
                      h.jsxs("div", {
                        className: "relative",
                        children: [
                          h.jsx("div", {
                            className:
                              "absolute -top-10 -left-10 w-32 h-32 bg-[#C62828] opacity-20 rounded-full blur-3xl z-0",
                          }),
                          h.jsx(Rn, {
                            mode: "wait",
                            children: h.jsxs(
                              oe.blockquote,
                              {
                                initial: { opacity: 0, x: 50 },
                                animate: { opacity: 1, x: 0 },
                                exit: { opacity: 0, x: -50 },
                                transition: { duration: 0.5 },
                                className:
                                  "relative bg-[#121212] text-gray-300 shadow-xl rounded-2xl p-6 sm:p-8 border-l-4 border-[#C62828] text-base sm:text-lg leading-relaxed z-10",
                                children: [
                                  h.jsx("svg", {
                                    className:
                                      "absolute top-[-10px] left-[-10px] w-10 h-10 text-[#C62828]",
                                    fill: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: h.jsx("path", {
                                      d: "M7.17 6A5.001 5.001 0 002 11v3a3 3 0 003 3h3a3 3 0 003-3v-2a3 3 0 00-3-3H6.83a5.001 5.001 0 01.34-2zM17.17 6A5.001 5.001 0 0012 11v3a3 3 0 003 3h3a3 3 0 003-3v-2a3 3 0 00-3-3h-.17a5.001 5.001 0 01.34-2z",
                                    }),
                                  }),
                                  "“",
                                  Rl[t].review,
                                  "”",
                                ],
                              },
                              Rl[t].name,
                            ),
                          }),
                        ],
                      }),
                      h.jsx("p", {
                        className:
                          "text-center text-[#C62828] font-bold text-xl pt-6",
                        children: '"We Move With Care. We Move With Heart."',
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  };
function uM() {
  return h.jsxs("section", {
    className: "relative w-full py-5 bg-[#F7F7F7] overflow-hidden",
    children: [
      h.jsx("svg", {
        className: "absolute -top-40 -left-40 w-[500px] h-[500px] opacity-10",
        viewBox: "0 0 400 400",
        fill: "none",
        children: h.jsx("circle", {
          cx: "200",
          cy: "200",
          r: "180",
          stroke: "#1E40AF",
          strokeWidth: "3",
        }),
      }),
      h.jsx("svg", {
        className:
          "absolute bottom-[-200px] right-[-200px] w-[520px] h-[520px] opacity-10",
        viewBox: "0 0 400 400",
        fill: "none",
        children: h.jsx("circle", {
          cx: "200",
          cy: "200",
          r: "190",
          stroke: "#DC2626",
          strokeWidth: "3",
        }),
      }),
      h.jsxs("div", {
        className: "relative z-10 max-w-7xl mx-auto px-6",
        children: [
          h.jsxs(oe.div, {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            className: "text-center mb-10",
            children: [
              h.jsx("h2", {
                className:
                  "text-4xl md:text-6xl font-extrabold text-black tracking-tight",
                children: "Vision & Mission",
              }),
              h.jsx("div", {
                className: "w-20 h-[3px] bg-red-600 mx-auto my-6",
              }),
              h.jsx("p", {
                className: "max-w-2xl mx-auto text-lg text-gray-600",
                children:
                  "Our commitment is driven by trust, experience, and excellence in professional relocation services across India.",
              }),
            ],
          }),
          h.jsxs("div", {
            className: "grid md:grid-cols-2 gap-14",
            children: [
              h.jsxs(oe.div, {
                initial: { opacity: 0, y: 30 },
                whileInView: { opacity: 1, y: 0 },
                transition: { duration: 0.6 },
                className:
                  "relative bg-white rounded-3xl shadow-xl border border-gray-200 p-12 hover:-translate-y-2 transition-transform",
                children: [
                  h.jsxs("div", {
                    className: "flex items-center gap-5 mb-8",
                    children: [
                      h.jsx("div", {
                        className:
                          "w-14 h-14 rounded-full flex items-center justify-center bg-blue-800/10",
                        children: h.jsx(ly, {
                          className: "text-blue-800 text-2xl",
                        }),
                      }),
                      h.jsx("h3", {
                        className: "text-3xl font-semibold text-black",
                        children: "Our Vision",
                      }),
                    ],
                  }),
                  h.jsxs("p", {
                    className: "text-gray-700 text-lg leading-relaxed",
                    children: [
                      "At",
                      " ",
                      h.jsx("span", {
                        className: "font-semibold text-black",
                        children: "Gurukirpa Relocation",
                      }),
                      ", our vision is to redefine relocation standards by delivering safe, transparent, and timely moving solutions. We aim to build long-term trust and become a nationally recognized name in the logistics and relocation industry.",
                    ],
                  }),
                ],
              }),
              h.jsxs(oe.div, {
                initial: { opacity: 0, y: 30 },
                whileInView: { opacity: 1, y: 0 },
                transition: { duration: 0.6, delay: 0.15 },
                className:
                  "relative bg-white rounded-3xl shadow-xl border border-gray-200 p-12 hover:-translate-y-2 transition-transform",
                children: [
                  h.jsxs("div", {
                    className: "flex items-center gap-5 mb-8",
                    children: [
                      h.jsx("div", {
                        className:
                          "w-14 h-14 rounded-full flex items-center justify-center bg-red-600/10",
                        children: h.jsx(B6, {
                          className: "text-red-600 text-2xl",
                        }),
                      }),
                      h.jsx("h3", {
                        className: "text-3xl font-semibold text-black",
                        children: "Our Mission",
                      }),
                    ],
                  }),
                  h.jsx("p", {
                    className: "text-gray-700 text-lg leading-relaxed",
                    children:
                      "Our mission is to deliver stress-free relocations through expert planning, trained professionals, and high-quality packing standards. We focus on safety, punctuality, and customer satisfaction in every move we execute.",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function ev(t) {
  return (
    t !== null &&
    typeof t == "object" &&
    "constructor" in t &&
    t.constructor === Object
  );
}
function bf(t, i) {
  (t === void 0 && (t = {}), i === void 0 && (i = {}));
  const s = ["__proto__", "constructor", "prototype"];
  Object.keys(i)
    .filter((r) => s.indexOf(r) < 0)
    .forEach((r) => {
      typeof t[r] > "u"
        ? (t[r] = i[r])
        : ev(i[r]) &&
          ev(t[r]) &&
          Object.keys(i[r]).length > 0 &&
          bf(t[r], i[r]);
    });
}
const gy = {
  body: {},
  addEventListener() {},
  removeEventListener() {},
  activeElement: { blur() {}, nodeName: "" },
  querySelector() {
    return null;
  },
  querySelectorAll() {
    return [];
  },
  getElementById() {
    return null;
  },
  createEvent() {
    return { initEvent() {} };
  },
  createElement() {
    return {
      children: [],
      childNodes: [],
      style: {},
      setAttribute() {},
      getElementsByTagName() {
        return [];
      },
    };
  },
  createElementNS() {
    return {};
  },
  importNode() {
    return null;
  },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: "",
  },
};
function an() {
  const t = typeof document < "u" ? document : {};
  return (bf(t, gy), t);
}
const dM = {
  document: gy,
  navigator: { userAgent: "" },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: "",
  },
  history: { replaceState() {}, pushState() {}, go() {}, back() {} },
  CustomEvent: function () {
    return this;
  },
  addEventListener() {},
  removeEventListener() {},
  getComputedStyle() {
    return {
      getPropertyValue() {
        return "";
      },
    };
  },
  Image() {},
  Date() {},
  screen: {},
  setTimeout() {},
  clearTimeout() {},
  matchMedia() {
    return {};
  },
  requestAnimationFrame(t) {
    return typeof setTimeout > "u" ? (t(), null) : setTimeout(t, 0);
  },
  cancelAnimationFrame(t) {
    typeof setTimeout > "u" || clearTimeout(t);
  },
};
function dt() {
  const t = typeof window < "u" ? window : {};
  return (bf(t, dM), t);
}
function fM(t) {
  return (
    t === void 0 && (t = ""),
    t
      .trim()
      .split(" ")
      .filter((i) => !!i.trim())
  );
}
function hM(t) {
  const i = t;
  Object.keys(i).forEach((s) => {
    try {
      i[s] = null;
    } catch {}
    try {
      delete i[s];
    } catch {}
  });
}
function vy(t, i) {
  return (i === void 0 && (i = 0), setTimeout(t, i));
}
function Kl() {
  return Date.now();
}
function mM(t) {
  const i = dt();
  let s;
  return (
    i.getComputedStyle && (s = i.getComputedStyle(t, null)),
    !s && t.currentStyle && (s = t.currentStyle),
    s || (s = t.style),
    s
  );
}
function pM(t, i) {
  i === void 0 && (i = "x");
  const s = dt();
  let r, o, c;
  const d = mM(t);
  return (
    s.WebKitCSSMatrix
      ? ((o = d.transform || d.webkitTransform),
        o.split(",").length > 6 &&
          (o = o
            .split(", ")
            .map((m) => m.replace(",", "."))
            .join(", ")),
        (c = new s.WebKitCSSMatrix(o === "none" ? "" : o)))
      : ((c =
          d.MozTransform ||
          d.OTransform ||
          d.MsTransform ||
          d.msTransform ||
          d.transform ||
          d
            .getPropertyValue("transform")
            .replace("translate(", "matrix(1, 0, 0, 1,")),
        (r = c.toString().split(","))),
    i === "x" &&
      (s.WebKitCSSMatrix
        ? (o = c.m41)
        : r.length === 16
          ? (o = parseFloat(r[12]))
          : (o = parseFloat(r[4]))),
    i === "y" &&
      (s.WebKitCSSMatrix
        ? (o = c.m42)
        : r.length === 16
          ? (o = parseFloat(r[13]))
          : (o = parseFloat(r[5]))),
    o || 0
  );
}
function Dl(t) {
  return (
    typeof t == "object" &&
    t !== null &&
    t.constructor &&
    Object.prototype.toString.call(t).slice(8, -1) === "Object"
  );
}
function gM(t) {
  return typeof window < "u" && typeof window.HTMLElement < "u"
    ? t instanceof HTMLElement
    : t && (t.nodeType === 1 || t.nodeType === 11);
}
function Ct() {
  const t = Object(arguments.length <= 0 ? void 0 : arguments[0]),
    i = ["__proto__", "constructor", "prototype"];
  for (let s = 1; s < arguments.length; s += 1) {
    const r = s < 0 || arguments.length <= s ? void 0 : arguments[s];
    if (r != null && !gM(r)) {
      const o = Object.keys(Object(r)).filter((c) => i.indexOf(c) < 0);
      for (let c = 0, d = o.length; c < d; c += 1) {
        const m = o[c],
          p = Object.getOwnPropertyDescriptor(r, m);
        p !== void 0 &&
          p.enumerable &&
          (Dl(t[m]) && Dl(r[m])
            ? r[m].__swiper__
              ? (t[m] = r[m])
              : Ct(t[m], r[m])
            : !Dl(t[m]) && Dl(r[m])
              ? ((t[m] = {}), r[m].__swiper__ ? (t[m] = r[m]) : Ct(t[m], r[m]))
              : (t[m] = r[m]));
      }
    }
  }
  return t;
}
function Ol(t, i, s) {
  t.style.setProperty(i, s);
}
function yy(t) {
  let { swiper: i, targetPosition: s, side: r } = t;
  const o = dt(),
    c = -i.translate;
  let d = null,
    m;
  const p = i.params.speed;
  ((i.wrapperEl.style.scrollSnapType = "none"),
    o.cancelAnimationFrame(i.cssModeFrameID));
  const g = s > c ? "next" : "prev",
    v = (b, T) => (g === "next" && b >= T) || (g === "prev" && b <= T),
    y = () => {
      ((m = new Date().getTime()), d === null && (d = m));
      const b = Math.max(Math.min((m - d) / p, 1), 0),
        T = 0.5 - Math.cos(b * Math.PI) / 2;
      let S = c + T * (s - c);
      if ((v(S, s) && (S = s), i.wrapperEl.scrollTo({ [r]: S }), v(S, s))) {
        ((i.wrapperEl.style.overflow = "hidden"),
          (i.wrapperEl.style.scrollSnapType = ""),
          setTimeout(() => {
            ((i.wrapperEl.style.overflow = ""),
              i.wrapperEl.scrollTo({ [r]: S }));
          }),
          o.cancelAnimationFrame(i.cssModeFrameID));
        return;
      }
      i.cssModeFrameID = o.requestAnimationFrame(y);
    };
  y();
}
function En(t, i) {
  i === void 0 && (i = "");
  const s = dt(),
    r = [...t.children];
  return (
    s.HTMLSlotElement &&
      t instanceof HTMLSlotElement &&
      r.push(...t.assignedElements()),
    i ? r.filter((o) => o.matches(i)) : r
  );
}
function vM(t, i) {
  const s = [i];
  for (; s.length > 0; ) {
    const r = s.shift();
    if (t === r) return !0;
    s.push(
      ...r.children,
      ...(r.shadowRoot ? r.shadowRoot.children : []),
      ...(r.assignedElements ? r.assignedElements() : []),
    );
  }
}
function yM(t, i) {
  const s = dt();
  let r = i.contains(t);
  return (
    !r &&
      s.HTMLSlotElement &&
      i instanceof HTMLSlotElement &&
      ((r = [...i.assignedElements()].includes(t)), r || (r = vM(t, i))),
    r
  );
}
function Zl(t) {
  try {
    console.warn(t);
    return;
  } catch {}
}
function Ed(t, i) {
  i === void 0 && (i = []);
  const s = document.createElement(t);
  return (s.classList.add(...(Array.isArray(i) ? i : fM(i))), s);
}
function xM(t, i) {
  const s = [];
  for (; t.previousElementSibling; ) {
    const r = t.previousElementSibling;
    (i ? r.matches(i) && s.push(r) : s.push(r), (t = r));
  }
  return s;
}
function bM(t, i) {
  const s = [];
  for (; t.nextElementSibling; ) {
    const r = t.nextElementSibling;
    (i ? r.matches(i) && s.push(r) : s.push(r), (t = r));
  }
  return s;
}
function ii(t, i) {
  return dt().getComputedStyle(t, null).getPropertyValue(i);
}
function tv(t) {
  let i = t,
    s;
  if (i) {
    for (s = 0; (i = i.previousSibling) !== null; )
      i.nodeType === 1 && (s += 1);
    return s;
  }
}
function wM(t, i) {
  const s = [];
  let r = t.parentElement;
  for (; r; ) (s.push(r), (r = r.parentElement));
  return s;
}
function nv(t, i, s) {
  const r = dt();
  return (
    t[i === "width" ? "offsetWidth" : "offsetHeight"] +
    parseFloat(
      r
        .getComputedStyle(t, null)
        .getPropertyValue(i === "width" ? "margin-right" : "margin-top"),
    ) +
    parseFloat(
      r
        .getComputedStyle(t, null)
        .getPropertyValue(i === "width" ? "margin-left" : "margin-bottom"),
    )
  );
}
function iv(t, i) {
  (i === void 0 && (i = ""),
    typeof trustedTypes < "u"
      ? (t.innerHTML = trustedTypes
          .createPolicy("html", { createHTML: (s) => s })
          .createHTML(i))
      : (t.innerHTML = i));
}
let Xu;
function SM() {
  const t = dt(),
    i = an();
  return {
    smoothScroll:
      i.documentElement &&
      i.documentElement.style &&
      "scrollBehavior" in i.documentElement.style,
    touch: !!(
      "ontouchstart" in t ||
      (t.DocumentTouch && i instanceof t.DocumentTouch)
    ),
  };
}
function xy() {
  return (Xu || (Xu = SM()), Xu);
}
let Fu;
function TM(t) {
  let { userAgent: i } = t === void 0 ? {} : t;
  const s = xy(),
    r = dt(),
    o = r.navigator.platform,
    c = i || r.navigator.userAgent,
    d = { ios: !1, android: !1 },
    m = r.screen.width,
    p = r.screen.height,
    g = c.match(/(Android);?[\s\/]+([\d.]+)?/);
  let v = c.match(/(iPad).*OS\s([\d_]+)/);
  const y = c.match(/(iPod)(.*OS\s([\d_]+))?/),
    b = !v && c.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
    T = o === "Win32";
  let S = o === "MacIntel";
  const C = [
    "1024x1366",
    "1366x1024",
    "834x1194",
    "1194x834",
    "834x1112",
    "1112x834",
    "768x1024",
    "1024x768",
    "820x1180",
    "1180x820",
    "810x1080",
    "1080x810",
  ];
  return (
    !v &&
      S &&
      s.touch &&
      C.indexOf(`${m}x${p}`) >= 0 &&
      ((v = c.match(/(Version)\/([\d.]+)/)),
      v || (v = [0, 1, "13_0_0"]),
      (S = !1)),
    g && !T && ((d.os = "android"), (d.android = !0)),
    (v || b || y) && ((d.os = "ios"), (d.ios = !0)),
    d
  );
}
function by(t) {
  return (t === void 0 && (t = {}), Fu || (Fu = TM(t)), Fu);
}
let Ku;
function MM() {
  const t = dt(),
    i = by();
  let s = !1;
  function r() {
    const m = t.navigator.userAgent.toLowerCase();
    return (
      m.indexOf("safari") >= 0 &&
      m.indexOf("chrome") < 0 &&
      m.indexOf("android") < 0
    );
  }
  if (r()) {
    const m = String(t.navigator.userAgent);
    if (m.includes("Version/")) {
      const [p, g] = m
        .split("Version/")[1]
        .split(" ")[0]
        .split(".")
        .map((v) => Number(v));
      s = p < 16 || (p === 16 && g < 2);
    }
  }
  const o = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(
      t.navigator.userAgent,
    ),
    c = r(),
    d = c || (o && i.ios);
  return {
    isSafari: s || c,
    needPerspectiveFix: s,
    need3dFix: d,
    isWebView: o,
  };
}
function wy() {
  return (Ku || (Ku = MM()), Ku);
}
function EM(t) {
  let { swiper: i, on: s, emit: r } = t;
  const o = dt();
  let c = null,
    d = null;
  const m = () => {
      !i || i.destroyed || !i.initialized || (r("beforeResize"), r("resize"));
    },
    p = () => {
      !i ||
        i.destroyed ||
        !i.initialized ||
        ((c = new ResizeObserver((y) => {
          d = o.requestAnimationFrame(() => {
            const { width: b, height: T } = i;
            let S = b,
              C = T;
            (y.forEach((O) => {
              let { contentBoxSize: M, contentRect: D, target: R } = O;
              (R && R !== i.el) ||
                ((S = D ? D.width : (M[0] || M).inlineSize),
                (C = D ? D.height : (M[0] || M).blockSize));
            }),
              (S !== b || C !== T) && m());
          });
        })),
        c.observe(i.el));
    },
    g = () => {
      (d && o.cancelAnimationFrame(d),
        c && c.unobserve && i.el && (c.unobserve(i.el), (c = null)));
    },
    v = () => {
      !i || i.destroyed || !i.initialized || r("orientationchange");
    };
  (s("init", () => {
    if (i.params.resizeObserver && typeof o.ResizeObserver < "u") {
      p();
      return;
    }
    (o.addEventListener("resize", m),
      o.addEventListener("orientationchange", v));
  }),
    s("destroy", () => {
      (g(),
        o.removeEventListener("resize", m),
        o.removeEventListener("orientationchange", v));
    }));
}
function AM(t) {
  let { swiper: i, extendParams: s, on: r, emit: o } = t;
  const c = [],
    d = dt(),
    m = function (v, y) {
      y === void 0 && (y = {});
      const b = d.MutationObserver || d.WebkitMutationObserver,
        T = new b((S) => {
          if (i.__preventObserver__) return;
          if (S.length === 1) {
            o("observerUpdate", S[0]);
            return;
          }
          const C = function () {
            o("observerUpdate", S[0]);
          };
          d.requestAnimationFrame
            ? d.requestAnimationFrame(C)
            : d.setTimeout(C, 0);
        });
      (T.observe(v, {
        attributes: typeof y.attributes > "u" ? !0 : y.attributes,
        childList: i.isElement || (typeof y.childList > "u" ? !0 : y).childList,
        characterData: typeof y.characterData > "u" ? !0 : y.characterData,
      }),
        c.push(T));
    },
    p = () => {
      if (i.params.observer) {
        if (i.params.observeParents) {
          const v = wM(i.hostEl);
          for (let y = 0; y < v.length; y += 1) m(v[y]);
        }
        (m(i.hostEl, { childList: i.params.observeSlideChildren }),
          m(i.wrapperEl, { attributes: !1 }));
      }
    },
    g = () => {
      (c.forEach((v) => {
        v.disconnect();
      }),
        c.splice(0, c.length));
    };
  (s({ observer: !1, observeParents: !1, observeSlideChildren: !1 }),
    r("init", p),
    r("destroy", g));
}
var jM = {
  on(t, i, s) {
    const r = this;
    if (!r.eventsListeners || r.destroyed || typeof i != "function") return r;
    const o = s ? "unshift" : "push";
    return (
      t.split(" ").forEach((c) => {
        (r.eventsListeners[c] || (r.eventsListeners[c] = []),
          r.eventsListeners[c][o](i));
      }),
      r
    );
  },
  once(t, i, s) {
    const r = this;
    if (!r.eventsListeners || r.destroyed || typeof i != "function") return r;
    function o() {
      (r.off(t, o), o.__emitterProxy && delete o.__emitterProxy);
      for (var c = arguments.length, d = new Array(c), m = 0; m < c; m++)
        d[m] = arguments[m];
      i.apply(r, d);
    }
    return ((o.__emitterProxy = i), r.on(t, o, s));
  },
  onAny(t, i) {
    const s = this;
    if (!s.eventsListeners || s.destroyed || typeof t != "function") return s;
    const r = i ? "unshift" : "push";
    return (
      s.eventsAnyListeners.indexOf(t) < 0 && s.eventsAnyListeners[r](t),
      s
    );
  },
  offAny(t) {
    const i = this;
    if (!i.eventsListeners || i.destroyed || !i.eventsAnyListeners) return i;
    const s = i.eventsAnyListeners.indexOf(t);
    return (s >= 0 && i.eventsAnyListeners.splice(s, 1), i);
  },
  off(t, i) {
    const s = this;
    return (
      !s.eventsListeners ||
        s.destroyed ||
        !s.eventsListeners ||
        t.split(" ").forEach((r) => {
          typeof i > "u"
            ? (s.eventsListeners[r] = [])
            : s.eventsListeners[r] &&
              s.eventsListeners[r].forEach((o, c) => {
                (o === i || (o.__emitterProxy && o.__emitterProxy === i)) &&
                  s.eventsListeners[r].splice(c, 1);
              });
        }),
      s
    );
  },
  emit() {
    const t = this;
    if (!t.eventsListeners || t.destroyed || !t.eventsListeners) return t;
    let i, s, r;
    for (var o = arguments.length, c = new Array(o), d = 0; d < o; d++)
      c[d] = arguments[d];
    return (
      typeof c[0] == "string" || Array.isArray(c[0])
        ? ((i = c[0]), (s = c.slice(1, c.length)), (r = t))
        : ((i = c[0].events), (s = c[0].data), (r = c[0].context || t)),
      s.unshift(r),
      (Array.isArray(i) ? i : i.split(" ")).forEach((p) => {
        (t.eventsAnyListeners &&
          t.eventsAnyListeners.length &&
          t.eventsAnyListeners.forEach((g) => {
            g.apply(r, [p, ...s]);
          }),
          t.eventsListeners &&
            t.eventsListeners[p] &&
            t.eventsListeners[p].forEach((g) => {
              g.apply(r, s);
            }));
      }),
      t
    );
  },
};
function CM() {
  const t = this;
  let i, s;
  const r = t.el;
  (typeof t.params.width < "u" && t.params.width !== null
    ? (i = t.params.width)
    : (i = r.clientWidth),
    typeof t.params.height < "u" && t.params.height !== null
      ? (s = t.params.height)
      : (s = r.clientHeight),
    !((i === 0 && t.isHorizontal()) || (s === 0 && t.isVertical())) &&
      ((i =
        i -
        parseInt(ii(r, "padding-left") || 0, 10) -
        parseInt(ii(r, "padding-right") || 0, 10)),
      (s =
        s -
        parseInt(ii(r, "padding-top") || 0, 10) -
        parseInt(ii(r, "padding-bottom") || 0, 10)),
      Number.isNaN(i) && (i = 0),
      Number.isNaN(s) && (s = 0),
      Object.assign(t, {
        width: i,
        height: s,
        size: t.isHorizontal() ? i : s,
      })));
}
function NM() {
  const t = this;
  function i(Q, $) {
    return parseFloat(Q.getPropertyValue(t.getDirectionLabel($)) || 0);
  }
  const s = t.params,
    { wrapperEl: r, slidesEl: o, size: c, rtlTranslate: d, wrongRTL: m } = t,
    p = t.virtual && s.virtual.enabled,
    g = p ? t.virtual.slides.length : t.slides.length,
    v = En(o, `.${t.params.slideClass}, swiper-slide`),
    y = p ? t.virtual.slides.length : v.length;
  let b = [];
  const T = [],
    S = [];
  let C = s.slidesOffsetBefore;
  typeof C == "function" && (C = s.slidesOffsetBefore.call(t));
  let O = s.slidesOffsetAfter;
  typeof O == "function" && (O = s.slidesOffsetAfter.call(t));
  const M = t.snapGrid.length,
    D = t.slidesGrid.length;
  let R = s.spaceBetween,
    U = -C,
    z = 0,
    F = 0;
  if (typeof c > "u") return;
  (typeof R == "string" && R.indexOf("%") >= 0
    ? (R = (parseFloat(R.replace("%", "")) / 100) * c)
    : typeof R == "string" && (R = parseFloat(R)),
    (t.virtualSize = -R),
    v.forEach((Q) => {
      (d ? (Q.style.marginLeft = "") : (Q.style.marginRight = ""),
        (Q.style.marginBottom = ""),
        (Q.style.marginTop = ""));
    }),
    s.centeredSlides &&
      s.cssMode &&
      (Ol(r, "--swiper-centered-offset-before", ""),
      Ol(r, "--swiper-centered-offset-after", "")));
  const Z = s.grid && s.grid.rows > 1 && t.grid;
  Z ? t.grid.initSlides(v) : t.grid && t.grid.unsetSlides();
  let H;
  const I =
    s.slidesPerView === "auto" &&
    s.breakpoints &&
    Object.keys(s.breakpoints).filter(
      (Q) => typeof s.breakpoints[Q].slidesPerView < "u",
    ).length > 0;
  for (let Q = 0; Q < y; Q += 1) {
    H = 0;
    let $;
    if (
      (v[Q] && ($ = v[Q]),
      Z && t.grid.updateSlide(Q, $, v),
      !(v[Q] && ii($, "display") === "none"))
    ) {
      if (s.slidesPerView === "auto") {
        I && (v[Q].style[t.getDirectionLabel("width")] = "");
        const te = getComputedStyle($),
          he = $.style.transform,
          Me = $.style.webkitTransform;
        if (
          (he && ($.style.transform = "none"),
          Me && ($.style.webkitTransform = "none"),
          s.roundLengths)
        )
          H = t.isHorizontal() ? nv($, "width") : nv($, "height");
        else {
          const xe = i(te, "width"),
            L = i(te, "padding-left"),
            K = i(te, "padding-right"),
            W = i(te, "margin-left"),
            ne = i(te, "margin-right"),
            E = te.getPropertyValue("box-sizing");
          if (E && E === "border-box") H = xe + W + ne;
          else {
            const { clientWidth: G, offsetWidth: ee } = $;
            H = xe + L + K + W + ne + (ee - G);
          }
        }
        (he && ($.style.transform = he),
          Me && ($.style.webkitTransform = Me),
          s.roundLengths && (H = Math.floor(H)));
      } else
        ((H = (c - (s.slidesPerView - 1) * R) / s.slidesPerView),
          s.roundLengths && (H = Math.floor(H)),
          v[Q] && (v[Q].style[t.getDirectionLabel("width")] = `${H}px`));
      (v[Q] && (v[Q].swiperSlideSize = H),
        S.push(H),
        s.centeredSlides
          ? ((U = U + H / 2 + z / 2 + R),
            z === 0 && Q !== 0 && (U = U - c / 2 - R),
            Q === 0 && (U = U - c / 2 - R),
            Math.abs(U) < 1 / 1e3 && (U = 0),
            s.roundLengths && (U = Math.floor(U)),
            F % s.slidesPerGroup === 0 && b.push(U),
            T.push(U))
          : (s.roundLengths && (U = Math.floor(U)),
            (F - Math.min(t.params.slidesPerGroupSkip, F)) %
              t.params.slidesPerGroup ===
              0 && b.push(U),
            T.push(U),
            (U = U + H + R)),
        (t.virtualSize += H + R),
        (z = H),
        (F += 1));
    }
  }
  if (
    ((t.virtualSize = Math.max(t.virtualSize, c) + O),
    d &&
      m &&
      (s.effect === "slide" || s.effect === "coverflow") &&
      (r.style.width = `${t.virtualSize + R}px`),
    s.setWrapperSize &&
      (r.style[t.getDirectionLabel("width")] = `${t.virtualSize + R}px`),
    Z && t.grid.updateWrapperSize(H, b),
    !s.centeredSlides)
  ) {
    const Q = [];
    for (let $ = 0; $ < b.length; $ += 1) {
      let te = b[$];
      (s.roundLengths && (te = Math.floor(te)),
        b[$] <= t.virtualSize - c && Q.push(te));
    }
    ((b = Q),
      Math.floor(t.virtualSize - c) - Math.floor(b[b.length - 1]) > 1 &&
        b.push(t.virtualSize - c));
  }
  if (p && s.loop) {
    const Q = S[0] + R;
    if (s.slidesPerGroup > 1) {
      const $ = Math.ceil(
          (t.virtual.slidesBefore + t.virtual.slidesAfter) / s.slidesPerGroup,
        ),
        te = Q * s.slidesPerGroup;
      for (let he = 0; he < $; he += 1) b.push(b[b.length - 1] + te);
    }
    for (let $ = 0; $ < t.virtual.slidesBefore + t.virtual.slidesAfter; $ += 1)
      (s.slidesPerGroup === 1 && b.push(b[b.length - 1] + Q),
        T.push(T[T.length - 1] + Q),
        (t.virtualSize += Q));
  }
  if ((b.length === 0 && (b = [0]), R !== 0)) {
    const Q =
      t.isHorizontal() && d ? "marginLeft" : t.getDirectionLabel("marginRight");
    v.filter(($, te) =>
      !s.cssMode || s.loop ? !0 : te !== v.length - 1,
    ).forEach(($) => {
      $.style[Q] = `${R}px`;
    });
  }
  if (s.centeredSlides && s.centeredSlidesBounds) {
    let Q = 0;
    (S.forEach((te) => {
      Q += te + (R || 0);
    }),
      (Q -= R));
    const $ = Q > c ? Q - c : 0;
    b = b.map((te) => (te <= 0 ? -C : te > $ ? $ + O : te));
  }
  if (s.centerInsufficientSlides) {
    let Q = 0;
    (S.forEach((te) => {
      Q += te + (R || 0);
    }),
      (Q -= R));
    const $ = (s.slidesOffsetBefore || 0) + (s.slidesOffsetAfter || 0);
    if (Q + $ < c) {
      const te = (c - Q - $) / 2;
      (b.forEach((he, Me) => {
        b[Me] = he - te;
      }),
        T.forEach((he, Me) => {
          T[Me] = he + te;
        }));
    }
  }
  if (
    (Object.assign(t, {
      slides: v,
      snapGrid: b,
      slidesGrid: T,
      slidesSizesGrid: S,
    }),
    s.centeredSlides && s.cssMode && !s.centeredSlidesBounds)
  ) {
    (Ol(r, "--swiper-centered-offset-before", `${-b[0]}px`),
      Ol(
        r,
        "--swiper-centered-offset-after",
        `${t.size / 2 - S[S.length - 1] / 2}px`,
      ));
    const Q = -t.snapGrid[0],
      $ = -t.slidesGrid[0];
    ((t.snapGrid = t.snapGrid.map((te) => te + Q)),
      (t.slidesGrid = t.slidesGrid.map((te) => te + $)));
  }
  if (
    (y !== g && t.emit("slidesLengthChange"),
    b.length !== M &&
      (t.params.watchOverflow && t.checkOverflow(),
      t.emit("snapGridLengthChange")),
    T.length !== D && t.emit("slidesGridLengthChange"),
    s.watchSlidesProgress && t.updateSlidesOffset(),
    t.emit("slidesUpdated"),
    !p && !s.cssMode && (s.effect === "slide" || s.effect === "fade"))
  ) {
    const Q = `${s.containerModifierClass}backface-hidden`,
      $ = t.el.classList.contains(Q);
    y <= s.maxBackfaceHiddenSlides
      ? $ || t.el.classList.add(Q)
      : $ && t.el.classList.remove(Q);
  }
}
function RM(t) {
  const i = this,
    s = [],
    r = i.virtual && i.params.virtual.enabled;
  let o = 0,
    c;
  typeof t == "number"
    ? i.setTransition(t)
    : t === !0 && i.setTransition(i.params.speed);
  const d = (m) => (r ? i.slides[i.getSlideIndexByData(m)] : i.slides[m]);
  if (i.params.slidesPerView !== "auto" && i.params.slidesPerView > 1)
    if (i.params.centeredSlides)
      (i.visibleSlides || []).forEach((m) => {
        s.push(m);
      });
    else
      for (c = 0; c < Math.ceil(i.params.slidesPerView); c += 1) {
        const m = i.activeIndex + c;
        if (m > i.slides.length && !r) break;
        s.push(d(m));
      }
  else s.push(d(i.activeIndex));
  for (c = 0; c < s.length; c += 1)
    if (typeof s[c] < "u") {
      const m = s[c].offsetHeight;
      o = m > o ? m : o;
    }
  (o || o === 0) && (i.wrapperEl.style.height = `${o}px`);
}
function DM() {
  const t = this,
    i = t.slides,
    s = t.isElement
      ? t.isHorizontal()
        ? t.wrapperEl.offsetLeft
        : t.wrapperEl.offsetTop
      : 0;
  for (let r = 0; r < i.length; r += 1)
    i[r].swiperSlideOffset =
      (t.isHorizontal() ? i[r].offsetLeft : i[r].offsetTop) -
      s -
      t.cssOverflowAdjustment();
}
const av = (t, i, s) => {
  i && !t.classList.contains(s)
    ? t.classList.add(s)
    : !i && t.classList.contains(s) && t.classList.remove(s);
};
function OM(t) {
  t === void 0 && (t = (this && this.translate) || 0);
  const i = this,
    s = i.params,
    { slides: r, rtlTranslate: o, snapGrid: c } = i;
  if (r.length === 0) return;
  typeof r[0].swiperSlideOffset > "u" && i.updateSlidesOffset();
  let d = -t;
  (o && (d = t), (i.visibleSlidesIndexes = []), (i.visibleSlides = []));
  let m = s.spaceBetween;
  typeof m == "string" && m.indexOf("%") >= 0
    ? (m = (parseFloat(m.replace("%", "")) / 100) * i.size)
    : typeof m == "string" && (m = parseFloat(m));
  for (let p = 0; p < r.length; p += 1) {
    const g = r[p];
    let v = g.swiperSlideOffset;
    s.cssMode && s.centeredSlides && (v -= r[0].swiperSlideOffset);
    const y =
        (d + (s.centeredSlides ? i.minTranslate() : 0) - v) /
        (g.swiperSlideSize + m),
      b =
        (d - c[0] + (s.centeredSlides ? i.minTranslate() : 0) - v) /
        (g.swiperSlideSize + m),
      T = -(d - v),
      S = T + i.slidesSizesGrid[p],
      C = T >= 0 && T <= i.size - i.slidesSizesGrid[p],
      O =
        (T >= 0 && T < i.size - 1) ||
        (S > 1 && S <= i.size) ||
        (T <= 0 && S >= i.size);
    (O && (i.visibleSlides.push(g), i.visibleSlidesIndexes.push(p)),
      av(g, O, s.slideVisibleClass),
      av(g, C, s.slideFullyVisibleClass),
      (g.progress = o ? -y : y),
      (g.originalProgress = o ? -b : b));
  }
}
function PM(t) {
  const i = this;
  if (typeof t > "u") {
    const v = i.rtlTranslate ? -1 : 1;
    t = (i && i.translate && i.translate * v) || 0;
  }
  const s = i.params,
    r = i.maxTranslate() - i.minTranslate();
  let { progress: o, isBeginning: c, isEnd: d, progressLoop: m } = i;
  const p = c,
    g = d;
  if (r === 0) ((o = 0), (c = !0), (d = !0));
  else {
    o = (t - i.minTranslate()) / r;
    const v = Math.abs(t - i.minTranslate()) < 1,
      y = Math.abs(t - i.maxTranslate()) < 1;
    ((c = v || o <= 0), (d = y || o >= 1), v && (o = 0), y && (o = 1));
  }
  if (s.loop) {
    const v = i.getSlideIndexByData(0),
      y = i.getSlideIndexByData(i.slides.length - 1),
      b = i.slidesGrid[v],
      T = i.slidesGrid[y],
      S = i.slidesGrid[i.slidesGrid.length - 1],
      C = Math.abs(t);
    (C >= b ? (m = (C - b) / S) : (m = (C + S - T) / S), m > 1 && (m -= 1));
  }
  (Object.assign(i, { progress: o, progressLoop: m, isBeginning: c, isEnd: d }),
    (s.watchSlidesProgress || (s.centeredSlides && s.autoHeight)) &&
      i.updateSlidesProgress(t),
    c && !p && i.emit("reachBeginning toEdge"),
    d && !g && i.emit("reachEnd toEdge"),
    ((p && !c) || (g && !d)) && i.emit("fromEdge"),
    i.emit("progress", o));
}
const Zu = (t, i, s) => {
  i && !t.classList.contains(s)
    ? t.classList.add(s)
    : !i && t.classList.contains(s) && t.classList.remove(s);
};
function zM() {
  const t = this,
    { slides: i, params: s, slidesEl: r, activeIndex: o } = t,
    c = t.virtual && s.virtual.enabled,
    d = t.grid && s.grid && s.grid.rows > 1,
    m = (y) => En(r, `.${s.slideClass}${y}, swiper-slide${y}`)[0];
  let p, g, v;
  if (c)
    if (s.loop) {
      let y = o - t.virtual.slidesBefore;
      (y < 0 && (y = t.virtual.slides.length + y),
        y >= t.virtual.slides.length && (y -= t.virtual.slides.length),
        (p = m(`[data-swiper-slide-index="${y}"]`)));
    } else p = m(`[data-swiper-slide-index="${o}"]`);
  else
    d
      ? ((p = i.find((y) => y.column === o)),
        (v = i.find((y) => y.column === o + 1)),
        (g = i.find((y) => y.column === o - 1)))
      : (p = i[o]);
  (p &&
    (d ||
      ((v = bM(p, `.${s.slideClass}, swiper-slide`)[0]),
      s.loop && !v && (v = i[0]),
      (g = xM(p, `.${s.slideClass}, swiper-slide`)[0]),
      s.loop && !g === 0 && (g = i[i.length - 1]))),
    i.forEach((y) => {
      (Zu(y, y === p, s.slideActiveClass),
        Zu(y, y === v, s.slideNextClass),
        Zu(y, y === g, s.slidePrevClass));
    }),
    t.emitSlidesClasses());
}
const _l = (t, i) => {
    if (!t || t.destroyed || !t.params) return;
    const s = () => (t.isElement ? "swiper-slide" : `.${t.params.slideClass}`),
      r = i.closest(s());
    if (r) {
      let o = r.querySelector(`.${t.params.lazyPreloaderClass}`);
      (!o &&
        t.isElement &&
        (r.shadowRoot
          ? (o = r.shadowRoot.querySelector(`.${t.params.lazyPreloaderClass}`))
          : requestAnimationFrame(() => {
              r.shadowRoot &&
                ((o = r.shadowRoot.querySelector(
                  `.${t.params.lazyPreloaderClass}`,
                )),
                o && o.remove());
            })),
        o && o.remove());
    }
  },
  Qu = (t, i) => {
    if (!t.slides[i]) return;
    const s = t.slides[i].querySelector('[loading="lazy"]');
    s && s.removeAttribute("loading");
  },
  Ad = (t) => {
    if (!t || t.destroyed || !t.params) return;
    let i = t.params.lazyPreloadPrevNext;
    const s = t.slides.length;
    if (!s || !i || i < 0) return;
    i = Math.min(i, s);
    const r =
        t.params.slidesPerView === "auto"
          ? t.slidesPerViewDynamic()
          : Math.ceil(t.params.slidesPerView),
      o = t.activeIndex;
    if (t.params.grid && t.params.grid.rows > 1) {
      const d = o,
        m = [d - i];
      (m.push(...Array.from({ length: i }).map((p, g) => d + r + g)),
        t.slides.forEach((p, g) => {
          m.includes(p.column) && Qu(t, g);
        }));
      return;
    }
    const c = o + r - 1;
    if (t.params.rewind || t.params.loop)
      for (let d = o - i; d <= c + i; d += 1) {
        const m = ((d % s) + s) % s;
        (m < o || m > c) && Qu(t, m);
      }
    else
      for (let d = Math.max(o - i, 0); d <= Math.min(c + i, s - 1); d += 1)
        d !== o && (d > c || d < o) && Qu(t, d);
  };
function LM(t) {
  const { slidesGrid: i, params: s } = t,
    r = t.rtlTranslate ? t.translate : -t.translate;
  let o;
  for (let c = 0; c < i.length; c += 1)
    typeof i[c + 1] < "u"
      ? r >= i[c] && r < i[c + 1] - (i[c + 1] - i[c]) / 2
        ? (o = c)
        : r >= i[c] && r < i[c + 1] && (o = c + 1)
      : r >= i[c] && (o = c);
  return (s.normalizeSlideIndex && (o < 0 || typeof o > "u") && (o = 0), o);
}
function kM(t) {
  const i = this,
    s = i.rtlTranslate ? i.translate : -i.translate,
    { snapGrid: r, params: o, activeIndex: c, realIndex: d, snapIndex: m } = i;
  let p = t,
    g;
  const v = (T) => {
    let S = T - i.virtual.slidesBefore;
    return (
      S < 0 && (S = i.virtual.slides.length + S),
      S >= i.virtual.slides.length && (S -= i.virtual.slides.length),
      S
    );
  };
  if ((typeof p > "u" && (p = LM(i)), r.indexOf(s) >= 0)) g = r.indexOf(s);
  else {
    const T = Math.min(o.slidesPerGroupSkip, p);
    g = T + Math.floor((p - T) / o.slidesPerGroup);
  }
  if ((g >= r.length && (g = r.length - 1), p === c && !i.params.loop)) {
    g !== m && ((i.snapIndex = g), i.emit("snapIndexChange"));
    return;
  }
  if (p === c && i.params.loop && i.virtual && i.params.virtual.enabled) {
    i.realIndex = v(p);
    return;
  }
  const y = i.grid && o.grid && o.grid.rows > 1;
  let b;
  if (i.virtual && o.virtual.enabled && o.loop) b = v(p);
  else if (y) {
    const T = i.slides.find((C) => C.column === p);
    let S = parseInt(T.getAttribute("data-swiper-slide-index"), 10);
    (Number.isNaN(S) && (S = Math.max(i.slides.indexOf(T), 0)),
      (b = Math.floor(S / o.grid.rows)));
  } else if (i.slides[p]) {
    const T = i.slides[p].getAttribute("data-swiper-slide-index");
    T ? (b = parseInt(T, 10)) : (b = p);
  } else b = p;
  (Object.assign(i, {
    previousSnapIndex: m,
    snapIndex: g,
    previousRealIndex: d,
    realIndex: b,
    previousIndex: c,
    activeIndex: p,
  }),
    i.initialized && Ad(i),
    i.emit("activeIndexChange"),
    i.emit("snapIndexChange"),
    (i.initialized || i.params.runCallbacksOnInit) &&
      (d !== b && i.emit("realIndexChange"), i.emit("slideChange")));
}
function BM(t, i) {
  const s = this,
    r = s.params;
  let o = t.closest(`.${r.slideClass}, swiper-slide`);
  !o &&
    s.isElement &&
    i &&
    i.length > 1 &&
    i.includes(t) &&
    [...i.slice(i.indexOf(t) + 1, i.length)].forEach((m) => {
      !o && m.matches && m.matches(`.${r.slideClass}, swiper-slide`) && (o = m);
    });
  let c = !1,
    d;
  if (o) {
    for (let m = 0; m < s.slides.length; m += 1)
      if (s.slides[m] === o) {
        ((c = !0), (d = m));
        break;
      }
  }
  if (o && c)
    ((s.clickedSlide = o),
      s.virtual && s.params.virtual.enabled
        ? (s.clickedIndex = parseInt(
            o.getAttribute("data-swiper-slide-index"),
            10,
          ))
        : (s.clickedIndex = d));
  else {
    ((s.clickedSlide = void 0), (s.clickedIndex = void 0));
    return;
  }
  r.slideToClickedSlide &&
    s.clickedIndex !== void 0 &&
    s.clickedIndex !== s.activeIndex &&
    s.slideToClickedSlide();
}
var VM = {
  updateSize: CM,
  updateSlides: NM,
  updateAutoHeight: RM,
  updateSlidesOffset: DM,
  updateSlidesProgress: OM,
  updateProgress: PM,
  updateSlidesClasses: zM,
  updateActiveIndex: kM,
  updateClickedSlide: BM,
};
function _M(t) {
  t === void 0 && (t = this.isHorizontal() ? "x" : "y");
  const i = this,
    { params: s, rtlTranslate: r, translate: o, wrapperEl: c } = i;
  if (s.virtualTranslate) return r ? -o : o;
  if (s.cssMode) return o;
  let d = pM(c, t);
  return ((d += i.cssOverflowAdjustment()), r && (d = -d), d || 0);
}
function UM(t, i) {
  const s = this,
    { rtlTranslate: r, params: o, wrapperEl: c, progress: d } = s;
  let m = 0,
    p = 0;
  const g = 0;
  (s.isHorizontal() ? (m = r ? -t : t) : (p = t),
    o.roundLengths && ((m = Math.floor(m)), (p = Math.floor(p))),
    (s.previousTranslate = s.translate),
    (s.translate = s.isHorizontal() ? m : p),
    o.cssMode
      ? (c[s.isHorizontal() ? "scrollLeft" : "scrollTop"] = s.isHorizontal()
          ? -m
          : -p)
      : o.virtualTranslate ||
        (s.isHorizontal()
          ? (m -= s.cssOverflowAdjustment())
          : (p -= s.cssOverflowAdjustment()),
        (c.style.transform = `translate3d(${m}px, ${p}px, ${g}px)`)));
  let v;
  const y = s.maxTranslate() - s.minTranslate();
  (y === 0 ? (v = 0) : (v = (t - s.minTranslate()) / y),
    v !== d && s.updateProgress(t),
    s.emit("setTranslate", s.translate, i));
}
function HM() {
  return -this.snapGrid[0];
}
function GM() {
  return -this.snapGrid[this.snapGrid.length - 1];
}
function qM(t, i, s, r, o) {
  (t === void 0 && (t = 0),
    i === void 0 && (i = this.params.speed),
    s === void 0 && (s = !0),
    r === void 0 && (r = !0));
  const c = this,
    { params: d, wrapperEl: m } = c;
  if (c.animating && d.preventInteractionOnTransition) return !1;
  const p = c.minTranslate(),
    g = c.maxTranslate();
  let v;
  if (
    (r && t > p ? (v = p) : r && t < g ? (v = g) : (v = t),
    c.updateProgress(v),
    d.cssMode)
  ) {
    const y = c.isHorizontal();
    if (i === 0) m[y ? "scrollLeft" : "scrollTop"] = -v;
    else {
      if (!c.support.smoothScroll)
        return (
          yy({ swiper: c, targetPosition: -v, side: y ? "left" : "top" }),
          !0
        );
      m.scrollTo({ [y ? "left" : "top"]: -v, behavior: "smooth" });
    }
    return !0;
  }
  return (
    i === 0
      ? (c.setTransition(0),
        c.setTranslate(v),
        s && (c.emit("beforeTransitionStart", i, o), c.emit("transitionEnd")))
      : (c.setTransition(i),
        c.setTranslate(v),
        s && (c.emit("beforeTransitionStart", i, o), c.emit("transitionStart")),
        c.animating ||
          ((c.animating = !0),
          c.onTranslateToWrapperTransitionEnd ||
            (c.onTranslateToWrapperTransitionEnd = function (b) {
              !c ||
                c.destroyed ||
                (b.target === this &&
                  (c.wrapperEl.removeEventListener(
                    "transitionend",
                    c.onTranslateToWrapperTransitionEnd,
                  ),
                  (c.onTranslateToWrapperTransitionEnd = null),
                  delete c.onTranslateToWrapperTransitionEnd,
                  (c.animating = !1),
                  s && c.emit("transitionEnd")));
            }),
          c.wrapperEl.addEventListener(
            "transitionend",
            c.onTranslateToWrapperTransitionEnd,
          ))),
    !0
  );
}
var YM = {
  getTranslate: _M,
  setTranslate: UM,
  minTranslate: HM,
  maxTranslate: GM,
  translateTo: qM,
};
function IM(t, i) {
  const s = this;
  (s.params.cssMode ||
    ((s.wrapperEl.style.transitionDuration = `${t}ms`),
    (s.wrapperEl.style.transitionDelay = t === 0 ? "0ms" : "")),
    s.emit("setTransition", t, i));
}
function Sy(t) {
  let { swiper: i, runCallbacks: s, direction: r, step: o } = t;
  const { activeIndex: c, previousIndex: d } = i;
  let m = r;
  (m || (c > d ? (m = "next") : c < d ? (m = "prev") : (m = "reset")),
    i.emit(`transition${o}`),
    s && m === "reset"
      ? i.emit(`slideResetTransition${o}`)
      : s &&
        c !== d &&
        (i.emit(`slideChangeTransition${o}`),
        m === "next"
          ? i.emit(`slideNextTransition${o}`)
          : i.emit(`slidePrevTransition${o}`)));
}
function XM(t, i) {
  t === void 0 && (t = !0);
  const s = this,
    { params: r } = s;
  r.cssMode ||
    (r.autoHeight && s.updateAutoHeight(),
    Sy({ swiper: s, runCallbacks: t, direction: i, step: "Start" }));
}
function FM(t, i) {
  t === void 0 && (t = !0);
  const s = this,
    { params: r } = s;
  ((s.animating = !1),
    !r.cssMode &&
      (s.setTransition(0),
      Sy({ swiper: s, runCallbacks: t, direction: i, step: "End" })));
}
var KM = { setTransition: IM, transitionStart: XM, transitionEnd: FM };
function ZM(t, i, s, r, o) {
  (t === void 0 && (t = 0),
    s === void 0 && (s = !0),
    typeof t == "string" && (t = parseInt(t, 10)));
  const c = this;
  let d = t;
  d < 0 && (d = 0);
  const {
    params: m,
    snapGrid: p,
    slidesGrid: g,
    previousIndex: v,
    activeIndex: y,
    rtlTranslate: b,
    wrapperEl: T,
    enabled: S,
  } = c;
  if (
    (!S && !r && !o) ||
    c.destroyed ||
    (c.animating && m.preventInteractionOnTransition)
  )
    return !1;
  typeof i > "u" && (i = c.params.speed);
  const C = Math.min(c.params.slidesPerGroupSkip, d);
  let O = C + Math.floor((d - C) / c.params.slidesPerGroup);
  O >= p.length && (O = p.length - 1);
  const M = -p[O];
  if (m.normalizeSlideIndex)
    for (let Z = 0; Z < g.length; Z += 1) {
      const H = -Math.floor(M * 100),
        I = Math.floor(g[Z] * 100),
        Q = Math.floor(g[Z + 1] * 100);
      typeof g[Z + 1] < "u"
        ? H >= I && H < Q - (Q - I) / 2
          ? (d = Z)
          : H >= I && H < Q && (d = Z + 1)
        : H >= I && (d = Z);
    }
  if (
    c.initialized &&
    d !== y &&
    ((!c.allowSlideNext &&
      (b
        ? M > c.translate && M > c.minTranslate()
        : M < c.translate && M < c.minTranslate())) ||
      (!c.allowSlidePrev &&
        M > c.translate &&
        M > c.maxTranslate() &&
        (y || 0) !== d))
  )
    return !1;
  (d !== (v || 0) && s && c.emit("beforeSlideChangeStart"),
    c.updateProgress(M));
  let D;
  d > y ? (D = "next") : d < y ? (D = "prev") : (D = "reset");
  const R = c.virtual && c.params.virtual.enabled;
  if (!(R && o) && ((b && -M === c.translate) || (!b && M === c.translate)))
    return (
      c.updateActiveIndex(d),
      m.autoHeight && c.updateAutoHeight(),
      c.updateSlidesClasses(),
      m.effect !== "slide" && c.setTranslate(M),
      D !== "reset" && (c.transitionStart(s, D), c.transitionEnd(s, D)),
      !1
    );
  if (m.cssMode) {
    const Z = c.isHorizontal(),
      H = b ? M : -M;
    if (i === 0)
      (R &&
        ((c.wrapperEl.style.scrollSnapType = "none"),
        (c._immediateVirtual = !0)),
        R && !c._cssModeVirtualInitialSet && c.params.initialSlide > 0
          ? ((c._cssModeVirtualInitialSet = !0),
            requestAnimationFrame(() => {
              T[Z ? "scrollLeft" : "scrollTop"] = H;
            }))
          : (T[Z ? "scrollLeft" : "scrollTop"] = H),
        R &&
          requestAnimationFrame(() => {
            ((c.wrapperEl.style.scrollSnapType = ""),
              (c._immediateVirtual = !1));
          }));
    else {
      if (!c.support.smoothScroll)
        return (
          yy({ swiper: c, targetPosition: H, side: Z ? "left" : "top" }),
          !0
        );
      T.scrollTo({ [Z ? "left" : "top"]: H, behavior: "smooth" });
    }
    return !0;
  }
  const F = wy().isSafari;
  return (
    R && !o && F && c.isElement && c.virtual.update(!1, !1, d),
    c.setTransition(i),
    c.setTranslate(M),
    c.updateActiveIndex(d),
    c.updateSlidesClasses(),
    c.emit("beforeTransitionStart", i, r),
    c.transitionStart(s, D),
    i === 0
      ? c.transitionEnd(s, D)
      : c.animating ||
        ((c.animating = !0),
        c.onSlideToWrapperTransitionEnd ||
          (c.onSlideToWrapperTransitionEnd = function (H) {
            !c ||
              c.destroyed ||
              (H.target === this &&
                (c.wrapperEl.removeEventListener(
                  "transitionend",
                  c.onSlideToWrapperTransitionEnd,
                ),
                (c.onSlideToWrapperTransitionEnd = null),
                delete c.onSlideToWrapperTransitionEnd,
                c.transitionEnd(s, D)));
          }),
        c.wrapperEl.addEventListener(
          "transitionend",
          c.onSlideToWrapperTransitionEnd,
        )),
    !0
  );
}
function QM(t, i, s, r) {
  (t === void 0 && (t = 0),
    s === void 0 && (s = !0),
    typeof t == "string" && (t = parseInt(t, 10)));
  const o = this;
  if (o.destroyed) return;
  typeof i > "u" && (i = o.params.speed);
  const c = o.grid && o.params.grid && o.params.grid.rows > 1;
  let d = t;
  if (o.params.loop)
    if (o.virtual && o.params.virtual.enabled) d = d + o.virtual.slidesBefore;
    else {
      let m;
      if (c) {
        const b = d * o.params.grid.rows;
        m = o.slides.find(
          (T) => T.getAttribute("data-swiper-slide-index") * 1 === b,
        ).column;
      } else m = o.getSlideIndexByData(d);
      const p = c
          ? Math.ceil(o.slides.length / o.params.grid.rows)
          : o.slides.length,
        { centeredSlides: g } = o.params;
      let v = o.params.slidesPerView;
      v === "auto"
        ? (v = o.slidesPerViewDynamic())
        : ((v = Math.ceil(parseFloat(o.params.slidesPerView, 10))),
          g && v % 2 === 0 && (v = v + 1));
      let y = p - m < v;
      if (
        (g && (y = y || m < Math.ceil(v / 2)),
        r && g && o.params.slidesPerView !== "auto" && !c && (y = !1),
        y)
      ) {
        const b = g
          ? m < o.activeIndex
            ? "prev"
            : "next"
          : m - o.activeIndex - 1 < o.params.slidesPerView
            ? "next"
            : "prev";
        o.loopFix({
          direction: b,
          slideTo: !0,
          activeSlideIndex: b === "next" ? m + 1 : m - p + 1,
          slideRealIndex: b === "next" ? o.realIndex : void 0,
        });
      }
      if (c) {
        const b = d * o.params.grid.rows;
        d = o.slides.find(
          (T) => T.getAttribute("data-swiper-slide-index") * 1 === b,
        ).column;
      } else d = o.getSlideIndexByData(d);
    }
  return (
    requestAnimationFrame(() => {
      o.slideTo(d, i, s, r);
    }),
    o
  );
}
function WM(t, i, s) {
  i === void 0 && (i = !0);
  const r = this,
    { enabled: o, params: c, animating: d } = r;
  if (!o || r.destroyed) return r;
  typeof t > "u" && (t = r.params.speed);
  let m = c.slidesPerGroup;
  c.slidesPerView === "auto" &&
    c.slidesPerGroup === 1 &&
    c.slidesPerGroupAuto &&
    (m = Math.max(r.slidesPerViewDynamic("current", !0), 1));
  const p = r.activeIndex < c.slidesPerGroupSkip ? 1 : m,
    g = r.virtual && c.virtual.enabled;
  if (c.loop) {
    if (d && !g && c.loopPreventsSliding) return !1;
    if (
      (r.loopFix({ direction: "next" }),
      (r._clientLeft = r.wrapperEl.clientLeft),
      r.activeIndex === r.slides.length - 1 && c.cssMode)
    )
      return (
        requestAnimationFrame(() => {
          r.slideTo(r.activeIndex + p, t, i, s);
        }),
        !0
      );
  }
  return c.rewind && r.isEnd
    ? r.slideTo(0, t, i, s)
    : r.slideTo(r.activeIndex + p, t, i, s);
}
function $M(t, i, s) {
  i === void 0 && (i = !0);
  const r = this,
    {
      params: o,
      snapGrid: c,
      slidesGrid: d,
      rtlTranslate: m,
      enabled: p,
      animating: g,
    } = r;
  if (!p || r.destroyed) return r;
  typeof t > "u" && (t = r.params.speed);
  const v = r.virtual && o.virtual.enabled;
  if (o.loop) {
    if (g && !v && o.loopPreventsSliding) return !1;
    (r.loopFix({ direction: "prev" }),
      (r._clientLeft = r.wrapperEl.clientLeft));
  }
  const y = m ? r.translate : -r.translate;
  function b(D) {
    return D < 0 ? -Math.floor(Math.abs(D)) : Math.floor(D);
  }
  const T = b(y),
    S = c.map((D) => b(D)),
    C = o.freeMode && o.freeMode.enabled;
  let O = c[S.indexOf(T) - 1];
  if (typeof O > "u" && (o.cssMode || C)) {
    let D;
    (c.forEach((R, U) => {
      T >= R && (D = U);
    }),
      typeof D < "u" && (O = C ? c[D] : c[D > 0 ? D - 1 : D]));
  }
  let M = 0;
  if (
    (typeof O < "u" &&
      ((M = d.indexOf(O)),
      M < 0 && (M = r.activeIndex - 1),
      o.slidesPerView === "auto" &&
        o.slidesPerGroup === 1 &&
        o.slidesPerGroupAuto &&
        ((M = M - r.slidesPerViewDynamic("previous", !0) + 1),
        (M = Math.max(M, 0)))),
    o.rewind && r.isBeginning)
  ) {
    const D =
      r.params.virtual && r.params.virtual.enabled && r.virtual
        ? r.virtual.slides.length - 1
        : r.slides.length - 1;
    return r.slideTo(D, t, i, s);
  } else if (o.loop && r.activeIndex === 0 && o.cssMode)
    return (
      requestAnimationFrame(() => {
        r.slideTo(M, t, i, s);
      }),
      !0
    );
  return r.slideTo(M, t, i, s);
}
function JM(t, i, s) {
  i === void 0 && (i = !0);
  const r = this;
  if (!r.destroyed)
    return (
      typeof t > "u" && (t = r.params.speed),
      r.slideTo(r.activeIndex, t, i, s)
    );
}
function eE(t, i, s, r) {
  (i === void 0 && (i = !0), r === void 0 && (r = 0.5));
  const o = this;
  if (o.destroyed) return;
  typeof t > "u" && (t = o.params.speed);
  let c = o.activeIndex;
  const d = Math.min(o.params.slidesPerGroupSkip, c),
    m = d + Math.floor((c - d) / o.params.slidesPerGroup),
    p = o.rtlTranslate ? o.translate : -o.translate;
  if (p >= o.snapGrid[m]) {
    const g = o.snapGrid[m],
      v = o.snapGrid[m + 1];
    p - g > (v - g) * r && (c += o.params.slidesPerGroup);
  } else {
    const g = o.snapGrid[m - 1],
      v = o.snapGrid[m];
    p - g <= (v - g) * r && (c -= o.params.slidesPerGroup);
  }
  return (
    (c = Math.max(c, 0)),
    (c = Math.min(c, o.slidesGrid.length - 1)),
    o.slideTo(c, t, i, s)
  );
}
function tE() {
  const t = this;
  if (t.destroyed) return;
  const { params: i, slidesEl: s } = t,
    r = i.slidesPerView === "auto" ? t.slidesPerViewDynamic() : i.slidesPerView;
  let o = t.getSlideIndexWhenGrid(t.clickedIndex),
    c;
  const d = t.isElement ? "swiper-slide" : `.${i.slideClass}`,
    m = t.grid && t.params.grid && t.params.grid.rows > 1;
  if (i.loop) {
    if (t.animating) return;
    ((c = parseInt(t.clickedSlide.getAttribute("data-swiper-slide-index"), 10)),
      i.centeredSlides
        ? t.slideToLoop(c)
        : o >
            (m
              ? (t.slides.length - r) / 2 - (t.params.grid.rows - 1)
              : t.slides.length - r)
          ? (t.loopFix(),
            (o = t.getSlideIndex(
              En(s, `${d}[data-swiper-slide-index="${c}"]`)[0],
            )),
            vy(() => {
              t.slideTo(o);
            }))
          : t.slideTo(o));
  } else t.slideTo(o);
}
var nE = {
  slideTo: ZM,
  slideToLoop: QM,
  slideNext: WM,
  slidePrev: $M,
  slideReset: JM,
  slideToClosest: eE,
  slideToClickedSlide: tE,
};
function iE(t, i) {
  const s = this,
    { params: r, slidesEl: o } = s;
  if (!r.loop || (s.virtual && s.params.virtual.enabled)) return;
  const c = () => {
      En(o, `.${r.slideClass}, swiper-slide`).forEach((T, S) => {
        T.setAttribute("data-swiper-slide-index", S);
      });
    },
    d = () => {
      const b = En(o, `.${r.slideBlankClass}`);
      (b.forEach((T) => {
        T.remove();
      }),
        b.length > 0 && (s.recalcSlides(), s.updateSlides()));
    },
    m = s.grid && r.grid && r.grid.rows > 1;
  r.loopAddBlankSlides && (r.slidesPerGroup > 1 || m) && d();
  const p = r.slidesPerGroup * (m ? r.grid.rows : 1),
    g = s.slides.length % p !== 0,
    v = m && s.slides.length % r.grid.rows !== 0,
    y = (b) => {
      for (let T = 0; T < b; T += 1) {
        const S = s.isElement
          ? Ed("swiper-slide", [r.slideBlankClass])
          : Ed("div", [r.slideClass, r.slideBlankClass]);
        s.slidesEl.append(S);
      }
    };
  if (g) {
    if (r.loopAddBlankSlides) {
      const b = p - (s.slides.length % p);
      (y(b), s.recalcSlides(), s.updateSlides());
    } else
      Zl(
        "Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)",
      );
    c();
  } else if (v) {
    if (r.loopAddBlankSlides) {
      const b = r.grid.rows - (s.slides.length % r.grid.rows);
      (y(b), s.recalcSlides(), s.updateSlides());
    } else
      Zl(
        "Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)",
      );
    c();
  } else c();
  s.loopFix({
    slideRealIndex: t,
    direction: r.centeredSlides ? void 0 : "next",
    initial: i,
  });
}
function aE(t) {
  let {
    slideRealIndex: i,
    slideTo: s = !0,
    direction: r,
    setTranslate: o,
    activeSlideIndex: c,
    initial: d,
    byController: m,
    byMousewheel: p,
  } = t === void 0 ? {} : t;
  const g = this;
  if (!g.params.loop) return;
  g.emit("beforeLoopFix");
  const {
      slides: v,
      allowSlidePrev: y,
      allowSlideNext: b,
      slidesEl: T,
      params: S,
    } = g,
    { centeredSlides: C, initialSlide: O } = S;
  if (
    ((g.allowSlidePrev = !0),
    (g.allowSlideNext = !0),
    g.virtual && S.virtual.enabled)
  ) {
    (s &&
      (!S.centeredSlides && g.snapIndex === 0
        ? g.slideTo(g.virtual.slides.length, 0, !1, !0)
        : S.centeredSlides && g.snapIndex < S.slidesPerView
          ? g.slideTo(g.virtual.slides.length + g.snapIndex, 0, !1, !0)
          : g.snapIndex === g.snapGrid.length - 1 &&
            g.slideTo(g.virtual.slidesBefore, 0, !1, !0)),
      (g.allowSlidePrev = y),
      (g.allowSlideNext = b),
      g.emit("loopFix"));
    return;
  }
  let M = S.slidesPerView;
  M === "auto"
    ? (M = g.slidesPerViewDynamic())
    : ((M = Math.ceil(parseFloat(S.slidesPerView, 10))),
      C && M % 2 === 0 && (M = M + 1));
  const D = S.slidesPerGroupAuto ? M : S.slidesPerGroup;
  let R = C ? Math.max(D, Math.ceil(M / 2)) : D;
  (R % D !== 0 && (R += D - (R % D)),
    (R += S.loopAdditionalSlides),
    (g.loopedSlides = R));
  const U = g.grid && S.grid && S.grid.rows > 1;
  v.length < M + R || (g.params.effect === "cards" && v.length < M + R * 2)
    ? Zl(
        "Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters",
      )
    : U &&
      S.grid.fill === "row" &&
      Zl(
        "Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`",
      );
  const z = [],
    F = [],
    Z = U ? Math.ceil(v.length / S.grid.rows) : v.length,
    H = d && Z - O < M && !C;
  let I = H ? O : g.activeIndex;
  typeof c > "u"
    ? (c = g.getSlideIndex(
        v.find((L) => L.classList.contains(S.slideActiveClass)),
      ))
    : (I = c);
  const Q = r === "next" || !r,
    $ = r === "prev" || !r;
  let te = 0,
    he = 0;
  const xe = (U ? v[c].column : c) + (C && typeof o > "u" ? -M / 2 + 0.5 : 0);
  if (xe < R) {
    te = Math.max(R - xe, D);
    for (let L = 0; L < R - xe; L += 1) {
      const K = L - Math.floor(L / Z) * Z;
      if (U) {
        const W = Z - K - 1;
        for (let ne = v.length - 1; ne >= 0; ne -= 1)
          v[ne].column === W && z.push(ne);
      } else z.push(Z - K - 1);
    }
  } else if (xe + M > Z - R) {
    ((he = Math.max(xe - (Z - R * 2), D)),
      H && (he = Math.max(he, M - Z + O + 1)));
    for (let L = 0; L < he; L += 1) {
      const K = L - Math.floor(L / Z) * Z;
      U
        ? v.forEach((W, ne) => {
            W.column === K && F.push(ne);
          })
        : F.push(K);
    }
  }
  if (
    ((g.__preventObserver__ = !0),
    requestAnimationFrame(() => {
      g.__preventObserver__ = !1;
    }),
    g.params.effect === "cards" &&
      v.length < M + R * 2 &&
      (F.includes(c) && F.splice(F.indexOf(c), 1),
      z.includes(c) && z.splice(z.indexOf(c), 1)),
    $ &&
      z.forEach((L) => {
        ((v[L].swiperLoopMoveDOM = !0),
          T.prepend(v[L]),
          (v[L].swiperLoopMoveDOM = !1));
      }),
    Q &&
      F.forEach((L) => {
        ((v[L].swiperLoopMoveDOM = !0),
          T.append(v[L]),
          (v[L].swiperLoopMoveDOM = !1));
      }),
    g.recalcSlides(),
    S.slidesPerView === "auto"
      ? g.updateSlides()
      : U &&
        ((z.length > 0 && $) || (F.length > 0 && Q)) &&
        g.slides.forEach((L, K) => {
          g.grid.updateSlide(K, L, g.slides);
        }),
    S.watchSlidesProgress && g.updateSlidesOffset(),
    s)
  ) {
    if (z.length > 0 && $) {
      if (typeof i > "u") {
        const L = g.slidesGrid[I],
          W = g.slidesGrid[I + te] - L;
        p
          ? g.setTranslate(g.translate - W)
          : (g.slideTo(I + Math.ceil(te), 0, !1, !0),
            o &&
              ((g.touchEventsData.startTranslate =
                g.touchEventsData.startTranslate - W),
              (g.touchEventsData.currentTranslate =
                g.touchEventsData.currentTranslate - W)));
      } else if (o) {
        const L = U ? z.length / S.grid.rows : z.length;
        (g.slideTo(g.activeIndex + L, 0, !1, !0),
          (g.touchEventsData.currentTranslate = g.translate));
      }
    } else if (F.length > 0 && Q)
      if (typeof i > "u") {
        const L = g.slidesGrid[I],
          W = g.slidesGrid[I - he] - L;
        p
          ? g.setTranslate(g.translate - W)
          : (g.slideTo(I - he, 0, !1, !0),
            o &&
              ((g.touchEventsData.startTranslate =
                g.touchEventsData.startTranslate - W),
              (g.touchEventsData.currentTranslate =
                g.touchEventsData.currentTranslate - W)));
      } else {
        const L = U ? F.length / S.grid.rows : F.length;
        g.slideTo(g.activeIndex - L, 0, !1, !0);
      }
  }
  if (
    ((g.allowSlidePrev = y),
    (g.allowSlideNext = b),
    g.controller && g.controller.control && !m)
  ) {
    const L = {
      slideRealIndex: i,
      direction: r,
      setTranslate: o,
      activeSlideIndex: c,
      byController: !0,
    };
    Array.isArray(g.controller.control)
      ? g.controller.control.forEach((K) => {
          !K.destroyed &&
            K.params.loop &&
            K.loopFix({
              ...L,
              slideTo: K.params.slidesPerView === S.slidesPerView ? s : !1,
            });
        })
      : g.controller.control instanceof g.constructor &&
        g.controller.control.params.loop &&
        g.controller.control.loopFix({
          ...L,
          slideTo:
            g.controller.control.params.slidesPerView === S.slidesPerView
              ? s
              : !1,
        });
  }
  g.emit("loopFix");
}
function sE() {
  const t = this,
    { params: i, slidesEl: s } = t;
  if (!i.loop || !s || (t.virtual && t.params.virtual.enabled)) return;
  t.recalcSlides();
  const r = [];
  (t.slides.forEach((o) => {
    const c =
      typeof o.swiperSlideIndex > "u"
        ? o.getAttribute("data-swiper-slide-index") * 1
        : o.swiperSlideIndex;
    r[c] = o;
  }),
    t.slides.forEach((o) => {
      o.removeAttribute("data-swiper-slide-index");
    }),
    r.forEach((o) => {
      s.append(o);
    }),
    t.recalcSlides(),
    t.slideTo(t.realIndex, 0));
}
var rE = { loopCreate: iE, loopFix: aE, loopDestroy: sE };
function lE(t) {
  const i = this;
  if (
    !i.params.simulateTouch ||
    (i.params.watchOverflow && i.isLocked) ||
    i.params.cssMode
  )
    return;
  const s = i.params.touchEventsTarget === "container" ? i.el : i.wrapperEl;
  (i.isElement && (i.__preventObserver__ = !0),
    (s.style.cursor = "move"),
    (s.style.cursor = t ? "grabbing" : "grab"),
    i.isElement &&
      requestAnimationFrame(() => {
        i.__preventObserver__ = !1;
      }));
}
function oE() {
  const t = this;
  (t.params.watchOverflow && t.isLocked) ||
    t.params.cssMode ||
    (t.isElement && (t.__preventObserver__ = !0),
    (t[
      t.params.touchEventsTarget === "container" ? "el" : "wrapperEl"
    ].style.cursor = ""),
    t.isElement &&
      requestAnimationFrame(() => {
        t.__preventObserver__ = !1;
      }));
}
var cE = { setGrabCursor: lE, unsetGrabCursor: oE };
function uE(t, i) {
  i === void 0 && (i = this);
  function s(r) {
    if (!r || r === an() || r === dt()) return null;
    r.assignedSlot && (r = r.assignedSlot);
    const o = r.closest(t);
    return !o && !r.getRootNode ? null : o || s(r.getRootNode().host);
  }
  return s(i);
}
function sv(t, i, s) {
  const r = dt(),
    { params: o } = t,
    c = o.edgeSwipeDetection,
    d = o.edgeSwipeThreshold;
  return c && (s <= d || s >= r.innerWidth - d)
    ? c === "prevent"
      ? (i.preventDefault(), !0)
      : !1
    : !0;
}
function dE(t) {
  const i = this,
    s = an();
  let r = t;
  r.originalEvent && (r = r.originalEvent);
  const o = i.touchEventsData;
  if (r.type === "pointerdown") {
    if (o.pointerId !== null && o.pointerId !== r.pointerId) return;
    o.pointerId = r.pointerId;
  } else
    r.type === "touchstart" &&
      r.targetTouches.length === 1 &&
      (o.touchId = r.targetTouches[0].identifier);
  if (r.type === "touchstart") {
    sv(i, r, r.targetTouches[0].pageX);
    return;
  }
  const { params: c, touches: d, enabled: m } = i;
  if (
    !m ||
    (!c.simulateTouch && r.pointerType === "mouse") ||
    (i.animating && c.preventInteractionOnTransition)
  )
    return;
  !i.animating && c.cssMode && c.loop && i.loopFix();
  let p = r.target;
  if (
    (c.touchEventsTarget === "wrapper" && !yM(p, i.wrapperEl)) ||
    ("which" in r && r.which === 3) ||
    ("button" in r && r.button > 0) ||
    (o.isTouched && o.isMoved)
  )
    return;
  const g = !!c.noSwipingClass && c.noSwipingClass !== "",
    v = r.composedPath ? r.composedPath() : r.path;
  g && r.target && r.target.shadowRoot && v && (p = v[0]);
  const y = c.noSwipingSelector ? c.noSwipingSelector : `.${c.noSwipingClass}`,
    b = !!(r.target && r.target.shadowRoot);
  if (c.noSwiping && (b ? uE(y, p) : p.closest(y))) {
    i.allowClick = !0;
    return;
  }
  if (c.swipeHandler && !p.closest(c.swipeHandler)) return;
  ((d.currentX = r.pageX), (d.currentY = r.pageY));
  const T = d.currentX,
    S = d.currentY;
  if (!sv(i, r, T)) return;
  (Object.assign(o, {
    isTouched: !0,
    isMoved: !1,
    allowTouchCallbacks: !0,
    isScrolling: void 0,
    startMoving: void 0,
  }),
    (d.startX = T),
    (d.startY = S),
    (o.touchStartTime = Kl()),
    (i.allowClick = !0),
    i.updateSize(),
    (i.swipeDirection = void 0),
    c.threshold > 0 && (o.allowThresholdMove = !1));
  let C = !0;
  (p.matches(o.focusableElements) &&
    ((C = !1), p.nodeName === "SELECT" && (o.isTouched = !1)),
    s.activeElement &&
      s.activeElement.matches(o.focusableElements) &&
      s.activeElement !== p &&
      (r.pointerType === "mouse" ||
        (r.pointerType !== "mouse" && !p.matches(o.focusableElements))) &&
      s.activeElement.blur());
  const O = C && i.allowTouchMove && c.touchStartPreventDefault;
  ((c.touchStartForcePreventDefault || O) &&
    !p.isContentEditable &&
    r.preventDefault(),
    c.freeMode &&
      c.freeMode.enabled &&
      i.freeMode &&
      i.animating &&
      !c.cssMode &&
      i.freeMode.onTouchStart(),
    i.emit("touchStart", r));
}
function fE(t) {
  const i = an(),
    s = this,
    r = s.touchEventsData,
    { params: o, touches: c, rtlTranslate: d, enabled: m } = s;
  if (!m || (!o.simulateTouch && t.pointerType === "mouse")) return;
  let p = t;
  if (
    (p.originalEvent && (p = p.originalEvent),
    p.type === "pointermove" &&
      (r.touchId !== null || p.pointerId !== r.pointerId))
  )
    return;
  let g;
  if (p.type === "touchmove") {
    if (
      ((g = [...p.changedTouches].find((z) => z.identifier === r.touchId)),
      !g || g.identifier !== r.touchId)
    )
      return;
  } else g = p;
  if (!r.isTouched) {
    r.startMoving && r.isScrolling && s.emit("touchMoveOpposite", p);
    return;
  }
  const v = g.pageX,
    y = g.pageY;
  if (p.preventedByNestedSwiper) {
    ((c.startX = v), (c.startY = y));
    return;
  }
  if (!s.allowTouchMove) {
    (p.target.matches(r.focusableElements) || (s.allowClick = !1),
      r.isTouched &&
        (Object.assign(c, { startX: v, startY: y, currentX: v, currentY: y }),
        (r.touchStartTime = Kl())));
    return;
  }
  if (o.touchReleaseOnEdges && !o.loop)
    if (s.isVertical()) {
      if (
        (y < c.startY && s.translate <= s.maxTranslate()) ||
        (y > c.startY && s.translate >= s.minTranslate())
      ) {
        ((r.isTouched = !1), (r.isMoved = !1));
        return;
      }
    } else {
      if (
        d &&
        ((v > c.startX && -s.translate <= s.maxTranslate()) ||
          (v < c.startX && -s.translate >= s.minTranslate()))
      )
        return;
      if (
        !d &&
        ((v < c.startX && s.translate <= s.maxTranslate()) ||
          (v > c.startX && s.translate >= s.minTranslate()))
      )
        return;
    }
  if (
    (i.activeElement &&
      i.activeElement.matches(r.focusableElements) &&
      i.activeElement !== p.target &&
      p.pointerType !== "mouse" &&
      i.activeElement.blur(),
    i.activeElement &&
      p.target === i.activeElement &&
      p.target.matches(r.focusableElements))
  ) {
    ((r.isMoved = !0), (s.allowClick = !1));
    return;
  }
  (r.allowTouchCallbacks && s.emit("touchMove", p),
    (c.previousX = c.currentX),
    (c.previousY = c.currentY),
    (c.currentX = v),
    (c.currentY = y));
  const b = c.currentX - c.startX,
    T = c.currentY - c.startY;
  if (s.params.threshold && Math.sqrt(b ** 2 + T ** 2) < s.params.threshold)
    return;
  if (typeof r.isScrolling > "u") {
    let z;
    (s.isHorizontal() && c.currentY === c.startY) ||
    (s.isVertical() && c.currentX === c.startX)
      ? (r.isScrolling = !1)
      : b * b + T * T >= 25 &&
        ((z = (Math.atan2(Math.abs(T), Math.abs(b)) * 180) / Math.PI),
        (r.isScrolling = s.isHorizontal()
          ? z > o.touchAngle
          : 90 - z > o.touchAngle));
  }
  if (
    (r.isScrolling && s.emit("touchMoveOpposite", p),
    typeof r.startMoving > "u" &&
      (c.currentX !== c.startX || c.currentY !== c.startY) &&
      (r.startMoving = !0),
    r.isScrolling ||
      (p.type === "touchmove" && r.preventTouchMoveFromPointerMove))
  ) {
    r.isTouched = !1;
    return;
  }
  if (!r.startMoving) return;
  ((s.allowClick = !1),
    !o.cssMode && p.cancelable && p.preventDefault(),
    o.touchMoveStopPropagation && !o.nested && p.stopPropagation());
  let S = s.isHorizontal() ? b : T,
    C = s.isHorizontal() ? c.currentX - c.previousX : c.currentY - c.previousY;
  (o.oneWayMovement &&
    ((S = Math.abs(S) * (d ? 1 : -1)), (C = Math.abs(C) * (d ? 1 : -1))),
    (c.diff = S),
    (S *= o.touchRatio),
    d && ((S = -S), (C = -C)));
  const O = s.touchesDirection;
  ((s.swipeDirection = S > 0 ? "prev" : "next"),
    (s.touchesDirection = C > 0 ? "prev" : "next"));
  const M = s.params.loop && !o.cssMode,
    D =
      (s.touchesDirection === "next" && s.allowSlideNext) ||
      (s.touchesDirection === "prev" && s.allowSlidePrev);
  if (!r.isMoved) {
    if (
      (M && D && s.loopFix({ direction: s.swipeDirection }),
      (r.startTranslate = s.getTranslate()),
      s.setTransition(0),
      s.animating)
    ) {
      const z = new window.CustomEvent("transitionend", {
        bubbles: !0,
        cancelable: !0,
        detail: { bySwiperTouchMove: !0 },
      });
      s.wrapperEl.dispatchEvent(z);
    }
    ((r.allowMomentumBounce = !1),
      o.grabCursor &&
        (s.allowSlideNext === !0 || s.allowSlidePrev === !0) &&
        s.setGrabCursor(!0),
      s.emit("sliderFirstMove", p));
  }
  if (
    (new Date().getTime(),
    o._loopSwapReset !== !1 &&
      r.isMoved &&
      r.allowThresholdMove &&
      O !== s.touchesDirection &&
      M &&
      D &&
      Math.abs(S) >= 1)
  ) {
    (Object.assign(c, {
      startX: v,
      startY: y,
      currentX: v,
      currentY: y,
      startTranslate: r.currentTranslate,
    }),
      (r.loopSwapReset = !0),
      (r.startTranslate = r.currentTranslate));
    return;
  }
  (s.emit("sliderMove", p),
    (r.isMoved = !0),
    (r.currentTranslate = S + r.startTranslate));
  let R = !0,
    U = o.resistanceRatio;
  if (
    (o.touchReleaseOnEdges && (U = 0),
    S > 0
      ? (M &&
          D &&
          r.allowThresholdMove &&
          r.currentTranslate >
            (o.centeredSlides
              ? s.minTranslate() -
                s.slidesSizesGrid[s.activeIndex + 1] -
                (o.slidesPerView !== "auto" &&
                s.slides.length - o.slidesPerView >= 2
                  ? s.slidesSizesGrid[s.activeIndex + 1] + s.params.spaceBetween
                  : 0) -
                s.params.spaceBetween
              : s.minTranslate()) &&
          s.loopFix({
            direction: "prev",
            setTranslate: !0,
            activeSlideIndex: 0,
          }),
        r.currentTranslate > s.minTranslate() &&
          ((R = !1),
          o.resistance &&
            (r.currentTranslate =
              s.minTranslate() -
              1 +
              (-s.minTranslate() + r.startTranslate + S) ** U)))
      : S < 0 &&
        (M &&
          D &&
          r.allowThresholdMove &&
          r.currentTranslate <
            (o.centeredSlides
              ? s.maxTranslate() +
                s.slidesSizesGrid[s.slidesSizesGrid.length - 1] +
                s.params.spaceBetween +
                (o.slidesPerView !== "auto" &&
                s.slides.length - o.slidesPerView >= 2
                  ? s.slidesSizesGrid[s.slidesSizesGrid.length - 1] +
                    s.params.spaceBetween
                  : 0)
              : s.maxTranslate()) &&
          s.loopFix({
            direction: "next",
            setTranslate: !0,
            activeSlideIndex:
              s.slides.length -
              (o.slidesPerView === "auto"
                ? s.slidesPerViewDynamic()
                : Math.ceil(parseFloat(o.slidesPerView, 10))),
          }),
        r.currentTranslate < s.maxTranslate() &&
          ((R = !1),
          o.resistance &&
            (r.currentTranslate =
              s.maxTranslate() +
              1 -
              (s.maxTranslate() - r.startTranslate - S) ** U))),
    R && (p.preventedByNestedSwiper = !0),
    !s.allowSlideNext &&
      s.swipeDirection === "next" &&
      r.currentTranslate < r.startTranslate &&
      (r.currentTranslate = r.startTranslate),
    !s.allowSlidePrev &&
      s.swipeDirection === "prev" &&
      r.currentTranslate > r.startTranslate &&
      (r.currentTranslate = r.startTranslate),
    !s.allowSlidePrev &&
      !s.allowSlideNext &&
      (r.currentTranslate = r.startTranslate),
    o.threshold > 0)
  )
    if (Math.abs(S) > o.threshold || r.allowThresholdMove) {
      if (!r.allowThresholdMove) {
        ((r.allowThresholdMove = !0),
          (c.startX = c.currentX),
          (c.startY = c.currentY),
          (r.currentTranslate = r.startTranslate),
          (c.diff = s.isHorizontal()
            ? c.currentX - c.startX
            : c.currentY - c.startY));
        return;
      }
    } else {
      r.currentTranslate = r.startTranslate;
      return;
    }
  !o.followFinger ||
    o.cssMode ||
    (((o.freeMode && o.freeMode.enabled && s.freeMode) ||
      o.watchSlidesProgress) &&
      (s.updateActiveIndex(), s.updateSlidesClasses()),
    o.freeMode && o.freeMode.enabled && s.freeMode && s.freeMode.onTouchMove(),
    s.updateProgress(r.currentTranslate),
    s.setTranslate(r.currentTranslate));
}
function hE(t) {
  const i = this,
    s = i.touchEventsData;
  let r = t;
  r.originalEvent && (r = r.originalEvent);
  let o;
  if (r.type === "touchend" || r.type === "touchcancel") {
    if (
      ((o = [...r.changedTouches].find((z) => z.identifier === s.touchId)),
      !o || o.identifier !== s.touchId)
    )
      return;
  } else {
    if (s.touchId !== null || r.pointerId !== s.pointerId) return;
    o = r;
  }
  if (
    ["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(
      r.type,
    ) &&
    !(
      ["pointercancel", "contextmenu"].includes(r.type) &&
      (i.browser.isSafari || i.browser.isWebView)
    )
  )
    return;
  ((s.pointerId = null), (s.touchId = null));
  const {
    params: d,
    touches: m,
    rtlTranslate: p,
    slidesGrid: g,
    enabled: v,
  } = i;
  if (!v || (!d.simulateTouch && r.pointerType === "mouse")) return;
  if (
    (s.allowTouchCallbacks && i.emit("touchEnd", r),
    (s.allowTouchCallbacks = !1),
    !s.isTouched)
  ) {
    (s.isMoved && d.grabCursor && i.setGrabCursor(!1),
      (s.isMoved = !1),
      (s.startMoving = !1));
    return;
  }
  d.grabCursor &&
    s.isMoved &&
    s.isTouched &&
    (i.allowSlideNext === !0 || i.allowSlidePrev === !0) &&
    i.setGrabCursor(!1);
  const y = Kl(),
    b = y - s.touchStartTime;
  if (i.allowClick) {
    const z = r.path || (r.composedPath && r.composedPath());
    (i.updateClickedSlide((z && z[0]) || r.target, z),
      i.emit("tap click", r),
      b < 300 &&
        y - s.lastClickTime < 300 &&
        i.emit("doubleTap doubleClick", r));
  }
  if (
    ((s.lastClickTime = Kl()),
    vy(() => {
      i.destroyed || (i.allowClick = !0);
    }),
    !s.isTouched ||
      !s.isMoved ||
      !i.swipeDirection ||
      (m.diff === 0 && !s.loopSwapReset) ||
      (s.currentTranslate === s.startTranslate && !s.loopSwapReset))
  ) {
    ((s.isTouched = !1), (s.isMoved = !1), (s.startMoving = !1));
    return;
  }
  ((s.isTouched = !1), (s.isMoved = !1), (s.startMoving = !1));
  let T;
  if (
    (d.followFinger
      ? (T = p ? i.translate : -i.translate)
      : (T = -s.currentTranslate),
    d.cssMode)
  )
    return;
  if (d.freeMode && d.freeMode.enabled) {
    i.freeMode.onTouchEnd({ currentPos: T });
    return;
  }
  const S = T >= -i.maxTranslate() && !i.params.loop;
  let C = 0,
    O = i.slidesSizesGrid[0];
  for (
    let z = 0;
    z < g.length;
    z += z < d.slidesPerGroupSkip ? 1 : d.slidesPerGroup
  ) {
    const F = z < d.slidesPerGroupSkip - 1 ? 1 : d.slidesPerGroup;
    typeof g[z + F] < "u"
      ? (S || (T >= g[z] && T < g[z + F])) && ((C = z), (O = g[z + F] - g[z]))
      : (S || T >= g[z]) && ((C = z), (O = g[g.length - 1] - g[g.length - 2]));
  }
  let M = null,
    D = null;
  d.rewind &&
    (i.isBeginning
      ? (D =
          d.virtual && d.virtual.enabled && i.virtual
            ? i.virtual.slides.length - 1
            : i.slides.length - 1)
      : i.isEnd && (M = 0));
  const R = (T - g[C]) / O,
    U = C < d.slidesPerGroupSkip - 1 ? 1 : d.slidesPerGroup;
  if (b > d.longSwipesMs) {
    if (!d.longSwipes) {
      i.slideTo(i.activeIndex);
      return;
    }
    (i.swipeDirection === "next" &&
      (R >= d.longSwipesRatio
        ? i.slideTo(d.rewind && i.isEnd ? M : C + U)
        : i.slideTo(C)),
      i.swipeDirection === "prev" &&
        (R > 1 - d.longSwipesRatio
          ? i.slideTo(C + U)
          : D !== null && R < 0 && Math.abs(R) > d.longSwipesRatio
            ? i.slideTo(D)
            : i.slideTo(C)));
  } else {
    if (!d.shortSwipes) {
      i.slideTo(i.activeIndex);
      return;
    }
    i.navigation &&
    (r.target === i.navigation.nextEl || r.target === i.navigation.prevEl)
      ? r.target === i.navigation.nextEl
        ? i.slideTo(C + U)
        : i.slideTo(C)
      : (i.swipeDirection === "next" && i.slideTo(M !== null ? M : C + U),
        i.swipeDirection === "prev" && i.slideTo(D !== null ? D : C));
  }
}
function rv() {
  const t = this,
    { params: i, el: s } = t;
  if (s && s.offsetWidth === 0) return;
  i.breakpoints && t.setBreakpoint();
  const { allowSlideNext: r, allowSlidePrev: o, snapGrid: c } = t,
    d = t.virtual && t.params.virtual.enabled;
  ((t.allowSlideNext = !0),
    (t.allowSlidePrev = !0),
    t.updateSize(),
    t.updateSlides(),
    t.updateSlidesClasses());
  const m = d && i.loop;
  ((i.slidesPerView === "auto" || i.slidesPerView > 1) &&
  t.isEnd &&
  !t.isBeginning &&
  !t.params.centeredSlides &&
  !m
    ? t.slideTo(t.slides.length - 1, 0, !1, !0)
    : t.params.loop && !d
      ? t.slideToLoop(t.realIndex, 0, !1, !0)
      : t.slideTo(t.activeIndex, 0, !1, !0),
    t.autoplay &&
      t.autoplay.running &&
      t.autoplay.paused &&
      (clearTimeout(t.autoplay.resizeTimeout),
      (t.autoplay.resizeTimeout = setTimeout(() => {
        t.autoplay &&
          t.autoplay.running &&
          t.autoplay.paused &&
          t.autoplay.resume();
      }, 500))),
    (t.allowSlidePrev = o),
    (t.allowSlideNext = r),
    t.params.watchOverflow && c !== t.snapGrid && t.checkOverflow());
}
function mE(t) {
  const i = this;
  i.enabled &&
    (i.allowClick ||
      (i.params.preventClicks && t.preventDefault(),
      i.params.preventClicksPropagation &&
        i.animating &&
        (t.stopPropagation(), t.stopImmediatePropagation())));
}
function pE() {
  const t = this,
    { wrapperEl: i, rtlTranslate: s, enabled: r } = t;
  if (!r) return;
  ((t.previousTranslate = t.translate),
    t.isHorizontal()
      ? (t.translate = -i.scrollLeft)
      : (t.translate = -i.scrollTop),
    t.translate === 0 && (t.translate = 0),
    t.updateActiveIndex(),
    t.updateSlidesClasses());
  let o;
  const c = t.maxTranslate() - t.minTranslate();
  (c === 0 ? (o = 0) : (o = (t.translate - t.minTranslate()) / c),
    o !== t.progress && t.updateProgress(s ? -t.translate : t.translate),
    t.emit("setTranslate", t.translate, !1));
}
function gE(t) {
  const i = this;
  (_l(i, t.target),
    !(
      i.params.cssMode ||
      (i.params.slidesPerView !== "auto" && !i.params.autoHeight)
    ) && i.update());
}
function vE() {
  const t = this;
  t.documentTouchHandlerProceeded ||
    ((t.documentTouchHandlerProceeded = !0),
    t.params.touchReleaseOnEdges && (t.el.style.touchAction = "auto"));
}
const Ty = (t, i) => {
  const s = an(),
    { params: r, el: o, wrapperEl: c, device: d } = t,
    m = !!r.nested,
    p = i === "on" ? "addEventListener" : "removeEventListener",
    g = i;
  !o ||
    typeof o == "string" ||
    (s[p]("touchstart", t.onDocumentTouchStart, { passive: !1, capture: m }),
    o[p]("touchstart", t.onTouchStart, { passive: !1 }),
    o[p]("pointerdown", t.onTouchStart, { passive: !1 }),
    s[p]("touchmove", t.onTouchMove, { passive: !1, capture: m }),
    s[p]("pointermove", t.onTouchMove, { passive: !1, capture: m }),
    s[p]("touchend", t.onTouchEnd, { passive: !0 }),
    s[p]("pointerup", t.onTouchEnd, { passive: !0 }),
    s[p]("pointercancel", t.onTouchEnd, { passive: !0 }),
    s[p]("touchcancel", t.onTouchEnd, { passive: !0 }),
    s[p]("pointerout", t.onTouchEnd, { passive: !0 }),
    s[p]("pointerleave", t.onTouchEnd, { passive: !0 }),
    s[p]("contextmenu", t.onTouchEnd, { passive: !0 }),
    (r.preventClicks || r.preventClicksPropagation) &&
      o[p]("click", t.onClick, !0),
    r.cssMode && c[p]("scroll", t.onScroll),
    r.updateOnWindowResize
      ? t[g](
          d.ios || d.android
            ? "resize orientationchange observerUpdate"
            : "resize observerUpdate",
          rv,
          !0,
        )
      : t[g]("observerUpdate", rv, !0),
    o[p]("load", t.onLoad, { capture: !0 }));
};
function yE() {
  const t = this,
    { params: i } = t;
  ((t.onTouchStart = dE.bind(t)),
    (t.onTouchMove = fE.bind(t)),
    (t.onTouchEnd = hE.bind(t)),
    (t.onDocumentTouchStart = vE.bind(t)),
    i.cssMode && (t.onScroll = pE.bind(t)),
    (t.onClick = mE.bind(t)),
    (t.onLoad = gE.bind(t)),
    Ty(t, "on"));
}
function xE() {
  Ty(this, "off");
}
var bE = { attachEvents: yE, detachEvents: xE };
const lv = (t, i) => t.grid && i.grid && i.grid.rows > 1;
function wE() {
  const t = this,
    { realIndex: i, initialized: s, params: r, el: o } = t,
    c = r.breakpoints;
  if (!c || (c && Object.keys(c).length === 0)) return;
  const d = an(),
    m =
      r.breakpointsBase === "window" || !r.breakpointsBase
        ? r.breakpointsBase
        : "container",
    p =
      ["window", "container"].includes(r.breakpointsBase) || !r.breakpointsBase
        ? t.el
        : d.querySelector(r.breakpointsBase),
    g = t.getBreakpoint(c, m, p);
  if (!g || t.currentBreakpoint === g) return;
  const y = (g in c ? c[g] : void 0) || t.originalParams,
    b = lv(t, r),
    T = lv(t, y),
    S = t.params.grabCursor,
    C = y.grabCursor,
    O = r.enabled;
  (b && !T
    ? (o.classList.remove(
        `${r.containerModifierClass}grid`,
        `${r.containerModifierClass}grid-column`,
      ),
      t.emitContainerClasses())
    : !b &&
      T &&
      (o.classList.add(`${r.containerModifierClass}grid`),
      ((y.grid.fill && y.grid.fill === "column") ||
        (!y.grid.fill && r.grid.fill === "column")) &&
        o.classList.add(`${r.containerModifierClass}grid-column`),
      t.emitContainerClasses()),
    S && !C ? t.unsetGrabCursor() : !S && C && t.setGrabCursor(),
    ["navigation", "pagination", "scrollbar"].forEach((F) => {
      if (typeof y[F] > "u") return;
      const Z = r[F] && r[F].enabled,
        H = y[F] && y[F].enabled;
      (Z && !H && t[F].disable(), !Z && H && t[F].enable());
    }));
  const M = y.direction && y.direction !== r.direction,
    D = r.loop && (y.slidesPerView !== r.slidesPerView || M),
    R = r.loop;
  (M && s && t.changeDirection(), Ct(t.params, y));
  const U = t.params.enabled,
    z = t.params.loop;
  (Object.assign(t, {
    allowTouchMove: t.params.allowTouchMove,
    allowSlideNext: t.params.allowSlideNext,
    allowSlidePrev: t.params.allowSlidePrev,
  }),
    O && !U ? t.disable() : !O && U && t.enable(),
    (t.currentBreakpoint = g),
    t.emit("_beforeBreakpoint", y),
    s &&
      (D
        ? (t.loopDestroy(), t.loopCreate(i), t.updateSlides())
        : !R && z
          ? (t.loopCreate(i), t.updateSlides())
          : R && !z && t.loopDestroy()),
    t.emit("breakpoint", y));
}
function SE(t, i, s) {
  if ((i === void 0 && (i = "window"), !t || (i === "container" && !s))) return;
  let r = !1;
  const o = dt(),
    c = i === "window" ? o.innerHeight : s.clientHeight,
    d = Object.keys(t).map((m) => {
      if (typeof m == "string" && m.indexOf("@") === 0) {
        const p = parseFloat(m.substr(1));
        return { value: c * p, point: m };
      }
      return { value: m, point: m };
    });
  d.sort((m, p) => parseInt(m.value, 10) - parseInt(p.value, 10));
  for (let m = 0; m < d.length; m += 1) {
    const { point: p, value: g } = d[m];
    i === "window"
      ? o.matchMedia(`(min-width: ${g}px)`).matches && (r = p)
      : g <= s.clientWidth && (r = p);
  }
  return r || "max";
}
var TE = { setBreakpoint: wE, getBreakpoint: SE };
function ME(t, i) {
  const s = [];
  return (
    t.forEach((r) => {
      typeof r == "object"
        ? Object.keys(r).forEach((o) => {
            r[o] && s.push(i + o);
          })
        : typeof r == "string" && s.push(i + r);
    }),
    s
  );
}
function EE() {
  const t = this,
    { classNames: i, params: s, rtl: r, el: o, device: c } = t,
    d = ME(
      [
        "initialized",
        s.direction,
        { "free-mode": t.params.freeMode && s.freeMode.enabled },
        { autoheight: s.autoHeight },
        { rtl: r },
        { grid: s.grid && s.grid.rows > 1 },
        {
          "grid-column": s.grid && s.grid.rows > 1 && s.grid.fill === "column",
        },
        { android: c.android },
        { ios: c.ios },
        { "css-mode": s.cssMode },
        { centered: s.cssMode && s.centeredSlides },
        { "watch-progress": s.watchSlidesProgress },
      ],
      s.containerModifierClass,
    );
  (i.push(...d), o.classList.add(...i), t.emitContainerClasses());
}
function AE() {
  const t = this,
    { el: i, classNames: s } = t;
  !i ||
    typeof i == "string" ||
    (i.classList.remove(...s), t.emitContainerClasses());
}
var jE = { addClasses: EE, removeClasses: AE };
function CE() {
  const t = this,
    { isLocked: i, params: s } = t,
    { slidesOffsetBefore: r } = s;
  if (r) {
    const o = t.slides.length - 1,
      c = t.slidesGrid[o] + t.slidesSizesGrid[o] + r * 2;
    t.isLocked = t.size > c;
  } else t.isLocked = t.snapGrid.length === 1;
  (s.allowSlideNext === !0 && (t.allowSlideNext = !t.isLocked),
    s.allowSlidePrev === !0 && (t.allowSlidePrev = !t.isLocked),
    i && i !== t.isLocked && (t.isEnd = !1),
    i !== t.isLocked && t.emit(t.isLocked ? "lock" : "unlock"));
}
var NE = { checkOverflow: CE },
  jd = {
    init: !0,
    direction: "horizontal",
    oneWayMovement: !1,
    swiperElementNodeName: "SWIPER-CONTAINER",
    touchEventsTarget: "wrapper",
    initialSlide: 0,
    speed: 300,
    cssMode: !1,
    updateOnWindowResize: !0,
    resizeObserver: !0,
    nested: !1,
    createElements: !1,
    eventsPrefix: "swiper",
    enabled: !0,
    focusableElements: "input, select, option, textarea, button, video, label",
    width: null,
    height: null,
    preventInteractionOnTransition: !1,
    userAgent: null,
    url: null,
    edgeSwipeDetection: !1,
    edgeSwipeThreshold: 20,
    autoHeight: !1,
    setWrapperSize: !1,
    virtualTranslate: !1,
    effect: "slide",
    breakpoints: void 0,
    breakpointsBase: "window",
    spaceBetween: 0,
    slidesPerView: 1,
    slidesPerGroup: 1,
    slidesPerGroupSkip: 0,
    slidesPerGroupAuto: !1,
    centeredSlides: !1,
    centeredSlidesBounds: !1,
    slidesOffsetBefore: 0,
    slidesOffsetAfter: 0,
    normalizeSlideIndex: !0,
    centerInsufficientSlides: !1,
    watchOverflow: !0,
    roundLengths: !1,
    touchRatio: 1,
    touchAngle: 45,
    simulateTouch: !0,
    shortSwipes: !0,
    longSwipes: !0,
    longSwipesRatio: 0.5,
    longSwipesMs: 300,
    followFinger: !0,
    allowTouchMove: !0,
    threshold: 5,
    touchMoveStopPropagation: !1,
    touchStartPreventDefault: !0,
    touchStartForcePreventDefault: !1,
    touchReleaseOnEdges: !1,
    uniqueNavElements: !0,
    resistance: !0,
    resistanceRatio: 0.85,
    watchSlidesProgress: !1,
    grabCursor: !1,
    preventClicks: !0,
    preventClicksPropagation: !0,
    slideToClickedSlide: !1,
    loop: !1,
    loopAddBlankSlides: !0,
    loopAdditionalSlides: 0,
    loopPreventsSliding: !0,
    rewind: !1,
    allowSlidePrev: !0,
    allowSlideNext: !0,
    swipeHandler: null,
    noSwiping: !0,
    noSwipingClass: "swiper-no-swiping",
    noSwipingSelector: null,
    passiveListeners: !0,
    maxBackfaceHiddenSlides: 10,
    containerModifierClass: "swiper-",
    slideClass: "swiper-slide",
    slideBlankClass: "swiper-slide-blank",
    slideActiveClass: "swiper-slide-active",
    slideVisibleClass: "swiper-slide-visible",
    slideFullyVisibleClass: "swiper-slide-fully-visible",
    slideNextClass: "swiper-slide-next",
    slidePrevClass: "swiper-slide-prev",
    wrapperClass: "swiper-wrapper",
    lazyPreloaderClass: "swiper-lazy-preloader",
    lazyPreloadPrevNext: 0,
    runCallbacksOnInit: !0,
    _emitClasses: !1,
  };
function RE(t, i) {
  return function (r) {
    r === void 0 && (r = {});
    const o = Object.keys(r)[0],
      c = r[o];
    if (typeof c != "object" || c === null) {
      Ct(i, r);
      return;
    }
    if (
      (t[o] === !0 && (t[o] = { enabled: !0 }),
      o === "navigation" &&
        t[o] &&
        t[o].enabled &&
        !t[o].prevEl &&
        !t[o].nextEl &&
        (t[o].auto = !0),
      ["pagination", "scrollbar"].indexOf(o) >= 0 &&
        t[o] &&
        t[o].enabled &&
        !t[o].el &&
        (t[o].auto = !0),
      !(o in t && "enabled" in c))
    ) {
      Ct(i, r);
      return;
    }
    (typeof t[o] == "object" && !("enabled" in t[o]) && (t[o].enabled = !0),
      t[o] || (t[o] = { enabled: !1 }),
      Ct(i, r));
  };
}
const Wu = {
    eventsEmitter: jM,
    update: VM,
    translate: YM,
    transition: KM,
    slide: nE,
    loop: rE,
    grabCursor: cE,
    events: bE,
    breakpoints: TE,
    checkOverflow: NE,
    classes: jE,
  },
  $u = {};
let wf = class Tn {
  constructor() {
    let i, s;
    for (var r = arguments.length, o = new Array(r), c = 0; c < r; c++)
      o[c] = arguments[c];
    (o.length === 1 &&
    o[0].constructor &&
    Object.prototype.toString.call(o[0]).slice(8, -1) === "Object"
      ? (s = o[0])
      : ([i, s] = o),
      s || (s = {}),
      (s = Ct({}, s)),
      i && !s.el && (s.el = i));
    const d = an();
    if (
      s.el &&
      typeof s.el == "string" &&
      d.querySelectorAll(s.el).length > 1
    ) {
      const v = [];
      return (
        d.querySelectorAll(s.el).forEach((y) => {
          const b = Ct({}, s, { el: y });
          v.push(new Tn(b));
        }),
        v
      );
    }
    const m = this;
    ((m.__swiper__ = !0),
      (m.support = xy()),
      (m.device = by({ userAgent: s.userAgent })),
      (m.browser = wy()),
      (m.eventsListeners = {}),
      (m.eventsAnyListeners = []),
      (m.modules = [...m.__modules__]),
      s.modules && Array.isArray(s.modules) && m.modules.push(...s.modules));
    const p = {};
    m.modules.forEach((v) => {
      v({
        params: s,
        swiper: m,
        extendParams: RE(s, p),
        on: m.on.bind(m),
        once: m.once.bind(m),
        off: m.off.bind(m),
        emit: m.emit.bind(m),
      });
    });
    const g = Ct({}, jd, p);
    return (
      (m.params = Ct({}, g, $u, s)),
      (m.originalParams = Ct({}, m.params)),
      (m.passedParams = Ct({}, s)),
      m.params &&
        m.params.on &&
        Object.keys(m.params.on).forEach((v) => {
          m.on(v, m.params.on[v]);
        }),
      m.params && m.params.onAny && m.onAny(m.params.onAny),
      Object.assign(m, {
        enabled: m.params.enabled,
        el: i,
        classNames: [],
        slides: [],
        slidesGrid: [],
        snapGrid: [],
        slidesSizesGrid: [],
        isHorizontal() {
          return m.params.direction === "horizontal";
        },
        isVertical() {
          return m.params.direction === "vertical";
        },
        activeIndex: 0,
        realIndex: 0,
        isBeginning: !0,
        isEnd: !1,
        translate: 0,
        previousTranslate: 0,
        progress: 0,
        velocity: 0,
        animating: !1,
        cssOverflowAdjustment() {
          return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
        },
        allowSlideNext: m.params.allowSlideNext,
        allowSlidePrev: m.params.allowSlidePrev,
        touchEventsData: {
          isTouched: void 0,
          isMoved: void 0,
          allowTouchCallbacks: void 0,
          touchStartTime: void 0,
          isScrolling: void 0,
          currentTranslate: void 0,
          startTranslate: void 0,
          allowThresholdMove: void 0,
          focusableElements: m.params.focusableElements,
          lastClickTime: 0,
          clickTimeout: void 0,
          velocities: [],
          allowMomentumBounce: void 0,
          startMoving: void 0,
          pointerId: null,
          touchId: null,
        },
        allowClick: !0,
        allowTouchMove: m.params.allowTouchMove,
        touches: { startX: 0, startY: 0, currentX: 0, currentY: 0, diff: 0 },
        imagesToLoad: [],
        imagesLoaded: 0,
      }),
      m.emit("_swiper"),
      m.params.init && m.init(),
      m
    );
  }
  getDirectionLabel(i) {
    return this.isHorizontal()
      ? i
      : {
          width: "height",
          "margin-top": "margin-left",
          "margin-bottom ": "margin-right",
          "margin-left": "margin-top",
          "margin-right": "margin-bottom",
          "padding-left": "padding-top",
          "padding-right": "padding-bottom",
          marginRight: "marginBottom",
        }[i];
  }
  getSlideIndex(i) {
    const { slidesEl: s, params: r } = this,
      o = En(s, `.${r.slideClass}, swiper-slide`),
      c = tv(o[0]);
    return tv(i) - c;
  }
  getSlideIndexByData(i) {
    return this.getSlideIndex(
      this.slides.find(
        (s) => s.getAttribute("data-swiper-slide-index") * 1 === i,
      ),
    );
  }
  getSlideIndexWhenGrid(i) {
    return (
      this.grid &&
        this.params.grid &&
        this.params.grid.rows > 1 &&
        (this.params.grid.fill === "column"
          ? (i = Math.floor(i / this.params.grid.rows))
          : this.params.grid.fill === "row" &&
            (i = i % Math.ceil(this.slides.length / this.params.grid.rows))),
      i
    );
  }
  recalcSlides() {
    const i = this,
      { slidesEl: s, params: r } = i;
    i.slides = En(s, `.${r.slideClass}, swiper-slide`);
  }
  enable() {
    const i = this;
    i.enabled ||
      ((i.enabled = !0),
      i.params.grabCursor && i.setGrabCursor(),
      i.emit("enable"));
  }
  disable() {
    const i = this;
    i.enabled &&
      ((i.enabled = !1),
      i.params.grabCursor && i.unsetGrabCursor(),
      i.emit("disable"));
  }
  setProgress(i, s) {
    const r = this;
    i = Math.min(Math.max(i, 0), 1);
    const o = r.minTranslate(),
      d = (r.maxTranslate() - o) * i + o;
    (r.translateTo(d, typeof s > "u" ? 0 : s),
      r.updateActiveIndex(),
      r.updateSlidesClasses());
  }
  emitContainerClasses() {
    const i = this;
    if (!i.params._emitClasses || !i.el) return;
    const s = i.el.className
      .split(" ")
      .filter(
        (r) =>
          r.indexOf("swiper") === 0 ||
          r.indexOf(i.params.containerModifierClass) === 0,
      );
    i.emit("_containerClasses", s.join(" "));
  }
  getSlideClasses(i) {
    const s = this;
    return s.destroyed
      ? ""
      : i.className
          .split(" ")
          .filter(
            (r) =>
              r.indexOf("swiper-slide") === 0 ||
              r.indexOf(s.params.slideClass) === 0,
          )
          .join(" ");
  }
  emitSlidesClasses() {
    const i = this;
    if (!i.params._emitClasses || !i.el) return;
    const s = [];
    (i.slides.forEach((r) => {
      const o = i.getSlideClasses(r);
      (s.push({ slideEl: r, classNames: o }), i.emit("_slideClass", r, o));
    }),
      i.emit("_slideClasses", s));
  }
  slidesPerViewDynamic(i, s) {
    (i === void 0 && (i = "current"), s === void 0 && (s = !1));
    const r = this,
      {
        params: o,
        slides: c,
        slidesGrid: d,
        slidesSizesGrid: m,
        size: p,
        activeIndex: g,
      } = r;
    let v = 1;
    if (typeof o.slidesPerView == "number") return o.slidesPerView;
    if (o.centeredSlides) {
      let y = c[g] ? Math.ceil(c[g].swiperSlideSize) : 0,
        b;
      for (let T = g + 1; T < c.length; T += 1)
        c[T] &&
          !b &&
          ((y += Math.ceil(c[T].swiperSlideSize)), (v += 1), y > p && (b = !0));
      for (let T = g - 1; T >= 0; T -= 1)
        c[T] &&
          !b &&
          ((y += c[T].swiperSlideSize), (v += 1), y > p && (b = !0));
    } else if (i === "current")
      for (let y = g + 1; y < c.length; y += 1)
        (s ? d[y] + m[y] - d[g] < p : d[y] - d[g] < p) && (v += 1);
    else for (let y = g - 1; y >= 0; y -= 1) d[g] - d[y] < p && (v += 1);
    return v;
  }
  update() {
    const i = this;
    if (!i || i.destroyed) return;
    const { snapGrid: s, params: r } = i;
    (r.breakpoints && i.setBreakpoint(),
      [...i.el.querySelectorAll('[loading="lazy"]')].forEach((d) => {
        d.complete && _l(i, d);
      }),
      i.updateSize(),
      i.updateSlides(),
      i.updateProgress(),
      i.updateSlidesClasses());
    function o() {
      const d = i.rtlTranslate ? i.translate * -1 : i.translate,
        m = Math.min(Math.max(d, i.maxTranslate()), i.minTranslate());
      (i.setTranslate(m), i.updateActiveIndex(), i.updateSlidesClasses());
    }
    let c;
    if (r.freeMode && r.freeMode.enabled && !r.cssMode)
      (o(), r.autoHeight && i.updateAutoHeight());
    else {
      if (
        (r.slidesPerView === "auto" || r.slidesPerView > 1) &&
        i.isEnd &&
        !r.centeredSlides
      ) {
        const d = i.virtual && r.virtual.enabled ? i.virtual.slides : i.slides;
        c = i.slideTo(d.length - 1, 0, !1, !0);
      } else c = i.slideTo(i.activeIndex, 0, !1, !0);
      c || o();
    }
    (r.watchOverflow && s !== i.snapGrid && i.checkOverflow(),
      i.emit("update"));
  }
  changeDirection(i, s) {
    s === void 0 && (s = !0);
    const r = this,
      o = r.params.direction;
    return (
      i || (i = o === "horizontal" ? "vertical" : "horizontal"),
      i === o ||
        (i !== "horizontal" && i !== "vertical") ||
        (r.el.classList.remove(`${r.params.containerModifierClass}${o}`),
        r.el.classList.add(`${r.params.containerModifierClass}${i}`),
        r.emitContainerClasses(),
        (r.params.direction = i),
        r.slides.forEach((c) => {
          i === "vertical" ? (c.style.width = "") : (c.style.height = "");
        }),
        r.emit("changeDirection"),
        s && r.update()),
      r
    );
  }
  changeLanguageDirection(i) {
    const s = this;
    (s.rtl && i === "rtl") ||
      (!s.rtl && i === "ltr") ||
      ((s.rtl = i === "rtl"),
      (s.rtlTranslate = s.params.direction === "horizontal" && s.rtl),
      s.rtl
        ? (s.el.classList.add(`${s.params.containerModifierClass}rtl`),
          (s.el.dir = "rtl"))
        : (s.el.classList.remove(`${s.params.containerModifierClass}rtl`),
          (s.el.dir = "ltr")),
      s.update());
  }
  mount(i) {
    const s = this;
    if (s.mounted) return !0;
    let r = i || s.params.el;
    if ((typeof r == "string" && (r = document.querySelector(r)), !r))
      return !1;
    ((r.swiper = s),
      r.parentNode &&
        r.parentNode.host &&
        r.parentNode.host.nodeName ===
          s.params.swiperElementNodeName.toUpperCase() &&
        (s.isElement = !0));
    const o = () =>
      `.${(s.params.wrapperClass || "").trim().split(" ").join(".")}`;
    let d =
      r && r.shadowRoot && r.shadowRoot.querySelector
        ? r.shadowRoot.querySelector(o())
        : En(r, o())[0];
    return (
      !d &&
        s.params.createElements &&
        ((d = Ed("div", s.params.wrapperClass)),
        r.append(d),
        En(r, `.${s.params.slideClass}`).forEach((m) => {
          d.append(m);
        })),
      Object.assign(s, {
        el: r,
        wrapperEl: d,
        slidesEl:
          s.isElement && !r.parentNode.host.slideSlots ? r.parentNode.host : d,
        hostEl: s.isElement ? r.parentNode.host : r,
        mounted: !0,
        rtl: r.dir.toLowerCase() === "rtl" || ii(r, "direction") === "rtl",
        rtlTranslate:
          s.params.direction === "horizontal" &&
          (r.dir.toLowerCase() === "rtl" || ii(r, "direction") === "rtl"),
        wrongRTL: ii(d, "display") === "-webkit-box",
      }),
      !0
    );
  }
  init(i) {
    const s = this;
    if (s.initialized || s.mount(i) === !1) return s;
    (s.emit("beforeInit"),
      s.params.breakpoints && s.setBreakpoint(),
      s.addClasses(),
      s.updateSize(),
      s.updateSlides(),
      s.params.watchOverflow && s.checkOverflow(),
      s.params.grabCursor && s.enabled && s.setGrabCursor(),
      s.params.loop && s.virtual && s.params.virtual.enabled
        ? s.slideTo(
            s.params.initialSlide + s.virtual.slidesBefore,
            0,
            s.params.runCallbacksOnInit,
            !1,
            !0,
          )
        : s.slideTo(
            s.params.initialSlide,
            0,
            s.params.runCallbacksOnInit,
            !1,
            !0,
          ),
      s.params.loop && s.loopCreate(void 0, !0),
      s.attachEvents());
    const o = [...s.el.querySelectorAll('[loading="lazy"]')];
    return (
      s.isElement && o.push(...s.hostEl.querySelectorAll('[loading="lazy"]')),
      o.forEach((c) => {
        c.complete
          ? _l(s, c)
          : c.addEventListener("load", (d) => {
              _l(s, d.target);
            });
      }),
      Ad(s),
      (s.initialized = !0),
      Ad(s),
      s.emit("init"),
      s.emit("afterInit"),
      s
    );
  }
  destroy(i, s) {
    (i === void 0 && (i = !0), s === void 0 && (s = !0));
    const r = this,
      { params: o, el: c, wrapperEl: d, slides: m } = r;
    return (
      typeof r.params > "u" ||
        r.destroyed ||
        (r.emit("beforeDestroy"),
        (r.initialized = !1),
        r.detachEvents(),
        o.loop && r.loopDestroy(),
        s &&
          (r.removeClasses(),
          c && typeof c != "string" && c.removeAttribute("style"),
          d && d.removeAttribute("style"),
          m &&
            m.length &&
            m.forEach((p) => {
              (p.classList.remove(
                o.slideVisibleClass,
                o.slideFullyVisibleClass,
                o.slideActiveClass,
                o.slideNextClass,
                o.slidePrevClass,
              ),
                p.removeAttribute("style"),
                p.removeAttribute("data-swiper-slide-index"));
            })),
        r.emit("destroy"),
        Object.keys(r.eventsListeners).forEach((p) => {
          r.off(p);
        }),
        i !== !1 &&
          (r.el && typeof r.el != "string" && (r.el.swiper = null), hM(r)),
        (r.destroyed = !0)),
      null
    );
  }
  static extendDefaults(i) {
    Ct($u, i);
  }
  static get extendedDefaults() {
    return $u;
  }
  static get defaults() {
    return jd;
  }
  static installModule(i) {
    Tn.prototype.__modules__ || (Tn.prototype.__modules__ = []);
    const s = Tn.prototype.__modules__;
    typeof i == "function" && s.indexOf(i) < 0 && s.push(i);
  }
  static use(i) {
    return Array.isArray(i)
      ? (i.forEach((s) => Tn.installModule(s)), Tn)
      : (Tn.installModule(i), Tn);
  }
};
Object.keys(Wu).forEach((t) => {
  Object.keys(Wu[t]).forEach((i) => {
    wf.prototype[i] = Wu[t][i];
  });
});
wf.use([EM, AM]);
const My = [
  "eventsPrefix",
  "injectStyles",
  "injectStylesUrls",
  "modules",
  "init",
  "_direction",
  "oneWayMovement",
  "swiperElementNodeName",
  "touchEventsTarget",
  "initialSlide",
  "_speed",
  "cssMode",
  "updateOnWindowResize",
  "resizeObserver",
  "nested",
  "focusableElements",
  "_enabled",
  "_width",
  "_height",
  "preventInteractionOnTransition",
  "userAgent",
  "url",
  "_edgeSwipeDetection",
  "_edgeSwipeThreshold",
  "_freeMode",
  "_autoHeight",
  "setWrapperSize",
  "virtualTranslate",
  "_effect",
  "breakpoints",
  "breakpointsBase",
  "_spaceBetween",
  "_slidesPerView",
  "maxBackfaceHiddenSlides",
  "_grid",
  "_slidesPerGroup",
  "_slidesPerGroupSkip",
  "_slidesPerGroupAuto",
  "_centeredSlides",
  "_centeredSlidesBounds",
  "_slidesOffsetBefore",
  "_slidesOffsetAfter",
  "normalizeSlideIndex",
  "_centerInsufficientSlides",
  "_watchOverflow",
  "roundLengths",
  "touchRatio",
  "touchAngle",
  "simulateTouch",
  "_shortSwipes",
  "_longSwipes",
  "longSwipesRatio",
  "longSwipesMs",
  "_followFinger",
  "allowTouchMove",
  "_threshold",
  "touchMoveStopPropagation",
  "touchStartPreventDefault",
  "touchStartForcePreventDefault",
  "touchReleaseOnEdges",
  "uniqueNavElements",
  "_resistance",
  "_resistanceRatio",
  "_watchSlidesProgress",
  "_grabCursor",
  "preventClicks",
  "preventClicksPropagation",
  "_slideToClickedSlide",
  "_loop",
  "loopAdditionalSlides",
  "loopAddBlankSlides",
  "loopPreventsSliding",
  "_rewind",
  "_allowSlidePrev",
  "_allowSlideNext",
  "_swipeHandler",
  "_noSwiping",
  "noSwipingClass",
  "noSwipingSelector",
  "passiveListeners",
  "containerModifierClass",
  "slideClass",
  "slideActiveClass",
  "slideVisibleClass",
  "slideFullyVisibleClass",
  "slideNextClass",
  "slidePrevClass",
  "slideBlankClass",
  "wrapperClass",
  "lazyPreloaderClass",
  "lazyPreloadPrevNext",
  "runCallbacksOnInit",
  "observer",
  "observeParents",
  "observeSlideChildren",
  "a11y",
  "_autoplay",
  "_controller",
  "coverflowEffect",
  "cubeEffect",
  "fadeEffect",
  "flipEffect",
  "creativeEffect",
  "cardsEffect",
  "hashNavigation",
  "history",
  "keyboard",
  "mousewheel",
  "_navigation",
  "_pagination",
  "parallax",
  "_scrollbar",
  "_thumbs",
  "virtual",
  "zoom",
  "control",
];
function Li(t) {
  return (
    typeof t == "object" &&
    t !== null &&
    t.constructor &&
    Object.prototype.toString.call(t).slice(8, -1) === "Object" &&
    !t.__swiper__
  );
}
function Aa(t, i) {
  const s = ["__proto__", "constructor", "prototype"];
  Object.keys(i)
    .filter((r) => s.indexOf(r) < 0)
    .forEach((r) => {
      typeof t[r] > "u"
        ? (t[r] = i[r])
        : Li(i[r]) && Li(t[r]) && Object.keys(i[r]).length > 0
          ? i[r].__swiper__
            ? (t[r] = i[r])
            : Aa(t[r], i[r])
          : (t[r] = i[r]);
    });
}
function Ey(t) {
  return (
    t === void 0 && (t = {}),
    t.navigation &&
      typeof t.navigation.nextEl > "u" &&
      typeof t.navigation.prevEl > "u"
  );
}
function Ay(t) {
  return (
    t === void 0 && (t = {}),
    t.pagination && typeof t.pagination.el > "u"
  );
}
function jy(t) {
  return (t === void 0 && (t = {}), t.scrollbar && typeof t.scrollbar.el > "u");
}
function Cy(t) {
  t === void 0 && (t = "");
  const i = t
      .split(" ")
      .map((r) => r.trim())
      .filter((r) => !!r),
    s = [];
  return (
    i.forEach((r) => {
      s.indexOf(r) < 0 && s.push(r);
    }),
    s.join(" ")
  );
}
function DE(t) {
  return (
    t === void 0 && (t = ""),
    t
      ? t.includes("swiper-wrapper")
        ? t
        : `swiper-wrapper ${t}`
      : "swiper-wrapper"
  );
}
function OE(t) {
  let {
    swiper: i,
    slides: s,
    passedParams: r,
    changedParams: o,
    nextEl: c,
    prevEl: d,
    scrollbarEl: m,
    paginationEl: p,
  } = t;
  const g = o.filter(
      (I) => I !== "children" && I !== "direction" && I !== "wrapperClass",
    ),
    {
      params: v,
      pagination: y,
      navigation: b,
      scrollbar: T,
      virtual: S,
      thumbs: C,
    } = i;
  let O, M, D, R, U, z, F, Z;
  (o.includes("thumbs") &&
    r.thumbs &&
    r.thumbs.swiper &&
    !r.thumbs.swiper.destroyed &&
    v.thumbs &&
    (!v.thumbs.swiper || v.thumbs.swiper.destroyed) &&
    (O = !0),
    o.includes("controller") &&
      r.controller &&
      r.controller.control &&
      v.controller &&
      !v.controller.control &&
      (M = !0),
    o.includes("pagination") &&
      r.pagination &&
      (r.pagination.el || p) &&
      (v.pagination || v.pagination === !1) &&
      y &&
      !y.el &&
      (D = !0),
    o.includes("scrollbar") &&
      r.scrollbar &&
      (r.scrollbar.el || m) &&
      (v.scrollbar || v.scrollbar === !1) &&
      T &&
      !T.el &&
      (R = !0),
    o.includes("navigation") &&
      r.navigation &&
      (r.navigation.prevEl || d) &&
      (r.navigation.nextEl || c) &&
      (v.navigation || v.navigation === !1) &&
      b &&
      !b.prevEl &&
      !b.nextEl &&
      (U = !0));
  const H = (I) => {
    i[I] &&
      (i[I].destroy(),
      I === "navigation"
        ? (i.isElement && (i[I].prevEl.remove(), i[I].nextEl.remove()),
          (v[I].prevEl = void 0),
          (v[I].nextEl = void 0),
          (i[I].prevEl = void 0),
          (i[I].nextEl = void 0))
        : (i.isElement && i[I].el.remove(),
          (v[I].el = void 0),
          (i[I].el = void 0)));
  };
  (o.includes("loop") &&
    i.isElement &&
    (v.loop && !r.loop ? (z = !0) : !v.loop && r.loop ? (F = !0) : (Z = !0)),
    g.forEach((I) => {
      if (Li(v[I]) && Li(r[I]))
        (Object.assign(v[I], r[I]),
          (I === "navigation" || I === "pagination" || I === "scrollbar") &&
            "enabled" in r[I] &&
            !r[I].enabled &&
            H(I));
      else {
        const Q = r[I];
        (Q === !0 || Q === !1) &&
        (I === "navigation" || I === "pagination" || I === "scrollbar")
          ? Q === !1 && H(I)
          : (v[I] = r[I]);
      }
    }),
    g.includes("controller") &&
      !M &&
      i.controller &&
      i.controller.control &&
      v.controller &&
      v.controller.control &&
      (i.controller.control = v.controller.control),
    o.includes("children") && s && S && v.virtual.enabled
      ? ((S.slides = s), S.update(!0))
      : o.includes("virtual") &&
        S &&
        v.virtual.enabled &&
        (s && (S.slides = s), S.update(!0)),
    o.includes("children") && s && v.loop && (Z = !0),
    O && C.init() && C.update(!0),
    M && (i.controller.control = v.controller.control),
    D &&
      (i.isElement &&
        (!p || typeof p == "string") &&
        ((p = document.createElement("div")),
        p.classList.add("swiper-pagination"),
        p.part.add("pagination"),
        i.el.appendChild(p)),
      p && (v.pagination.el = p),
      y.init(),
      y.render(),
      y.update()),
    R &&
      (i.isElement &&
        (!m || typeof m == "string") &&
        ((m = document.createElement("div")),
        m.classList.add("swiper-scrollbar"),
        m.part.add("scrollbar"),
        i.el.appendChild(m)),
      m && (v.scrollbar.el = m),
      T.init(),
      T.updateSize(),
      T.setTranslate()),
    U &&
      (i.isElement &&
        ((!c || typeof c == "string") &&
          ((c = document.createElement("div")),
          c.classList.add("swiper-button-next"),
          iv(c, i.hostEl.constructor.nextButtonSvg),
          c.part.add("button-next"),
          i.el.appendChild(c)),
        (!d || typeof d == "string") &&
          ((d = document.createElement("div")),
          d.classList.add("swiper-button-prev"),
          iv(d, i.hostEl.constructor.prevButtonSvg),
          d.part.add("button-prev"),
          i.el.appendChild(d))),
      c && (v.navigation.nextEl = c),
      d && (v.navigation.prevEl = d),
      b.init(),
      b.update()),
    o.includes("allowSlideNext") && (i.allowSlideNext = r.allowSlideNext),
    o.includes("allowSlidePrev") && (i.allowSlidePrev = r.allowSlidePrev),
    o.includes("direction") && i.changeDirection(r.direction, !1),
    (z || Z) && i.loopDestroy(),
    (F || Z) && i.loopCreate(),
    i.update());
}
function PE(t, i) {
  (t === void 0 && (t = {}), i === void 0 && (i = !0));
  const s = { on: {} },
    r = {},
    o = {};
  (Aa(s, jd), (s._emitClasses = !0), (s.init = !1));
  const c = {},
    d = My.map((p) => p.replace(/_/, "")),
    m = Object.assign({}, t);
  return (
    Object.keys(m).forEach((p) => {
      typeof t[p] > "u" ||
        (d.indexOf(p) >= 0
          ? Li(t[p])
            ? ((s[p] = {}), (o[p] = {}), Aa(s[p], t[p]), Aa(o[p], t[p]))
            : ((s[p] = t[p]), (o[p] = t[p]))
          : p.search(/on[A-Z]/) === 0 && typeof t[p] == "function"
            ? i
              ? (r[`${p[2].toLowerCase()}${p.substr(3)}`] = t[p])
              : (s.on[`${p[2].toLowerCase()}${p.substr(3)}`] = t[p])
            : (c[p] = t[p]));
    }),
    ["navigation", "pagination", "scrollbar"].forEach((p) => {
      (s[p] === !0 && (s[p] = {}), s[p] === !1 && delete s[p]);
    }),
    { params: s, passedParams: o, rest: c, events: r }
  );
}
function zE(t, i) {
  let {
    el: s,
    nextEl: r,
    prevEl: o,
    paginationEl: c,
    scrollbarEl: d,
    swiper: m,
  } = t;
  (Ey(i) &&
    r &&
    o &&
    ((m.params.navigation.nextEl = r),
    (m.originalParams.navigation.nextEl = r),
    (m.params.navigation.prevEl = o),
    (m.originalParams.navigation.prevEl = o)),
    Ay(i) &&
      c &&
      ((m.params.pagination.el = c), (m.originalParams.pagination.el = c)),
    jy(i) &&
      d &&
      ((m.params.scrollbar.el = d), (m.originalParams.scrollbar.el = d)),
    m.init(s));
}
function LE(t, i, s, r, o) {
  const c = [];
  if (!i) return c;
  const d = (p) => {
    c.indexOf(p) < 0 && c.push(p);
  };
  if (s && r) {
    const p = r.map(o),
      g = s.map(o);
    (p.join("") !== g.join("") && d("children"),
      r.length !== s.length && d("children"));
  }
  return (
    My.filter((p) => p[0] === "_")
      .map((p) => p.replace(/_/, ""))
      .forEach((p) => {
        if (p in t && p in i)
          if (Li(t[p]) && Li(i[p])) {
            const g = Object.keys(t[p]),
              v = Object.keys(i[p]);
            g.length !== v.length
              ? d(p)
              : (g.forEach((y) => {
                  t[p][y] !== i[p][y] && d(p);
                }),
                v.forEach((y) => {
                  t[p][y] !== i[p][y] && d(p);
                }));
          } else t[p] !== i[p] && d(p);
      }),
    c
  );
}
const kE = (t) => {
  !t ||
    t.destroyed ||
    !t.params.virtual ||
    (t.params.virtual && !t.params.virtual.enabled) ||
    (t.updateSlides(),
    t.updateProgress(),
    t.updateSlidesClasses(),
    t.emit("_virtualUpdated"),
    t.parallax &&
      t.params.parallax &&
      t.params.parallax.enabled &&
      t.parallax.setTranslate());
};
function Ql() {
  return (
    (Ql = Object.assign
      ? Object.assign.bind()
      : function (t) {
          for (var i = 1; i < arguments.length; i++) {
            var s = arguments[i];
            for (var r in s)
              Object.prototype.hasOwnProperty.call(s, r) && (t[r] = s[r]);
          }
          return t;
        }),
    Ql.apply(this, arguments)
  );
}
function Ny(t) {
  return (
    t.type && t.type.displayName && t.type.displayName.includes("SwiperSlide")
  );
}
function Ry(t) {
  const i = [];
  return (
    Re.Children.toArray(t).forEach((s) => {
      Ny(s)
        ? i.push(s)
        : s.props &&
          s.props.children &&
          Ry(s.props.children).forEach((r) => i.push(r));
    }),
    i
  );
}
function BE(t) {
  const i = [],
    s = {
      "container-start": [],
      "container-end": [],
      "wrapper-start": [],
      "wrapper-end": [],
    };
  return (
    Re.Children.toArray(t).forEach((r) => {
      if (Ny(r)) i.push(r);
      else if (r.props && r.props.slot && s[r.props.slot])
        s[r.props.slot].push(r);
      else if (r.props && r.props.children) {
        const o = Ry(r.props.children);
        o.length > 0 ? o.forEach((c) => i.push(c)) : s["container-end"].push(r);
      } else s["container-end"].push(r);
    }),
    { slides: i, slots: s }
  );
}
function VE(t, i, s) {
  if (!s) return null;
  const r = (v) => {
      let y = v;
      return (
        v < 0 ? (y = i.length + v) : y >= i.length && (y = y - i.length),
        y
      );
    },
    o = t.isHorizontal()
      ? { [t.rtlTranslate ? "right" : "left"]: `${s.offset}px` }
      : { top: `${s.offset}px` },
    { from: c, to: d } = s,
    m = t.params.loop ? -i.length : 0,
    p = t.params.loop ? i.length * 2 : i.length,
    g = [];
  for (let v = m; v < p; v += 1) v >= c && v <= d && g.push(i[r(v)]);
  return g.map((v, y) =>
    Re.cloneElement(v, {
      swiper: t,
      style: o,
      key: v.props.virtualIndex || v.key || `slide-${y}`,
    }),
  );
}
function Xs(t, i) {
  return typeof window > "u" ? A.useEffect(t, i) : A.useLayoutEffect(t, i);
}
const ov = A.createContext(null),
  _E = A.createContext(null),
  Dy = A.forwardRef(function (t, i) {
    let {
        className: s,
        tag: r = "div",
        wrapperTag: o = "div",
        children: c,
        onSwiper: d,
        ...m
      } = t === void 0 ? {} : t,
      p = !1;
    const [g, v] = A.useState("swiper"),
      [y, b] = A.useState(null),
      [T, S] = A.useState(!1),
      C = A.useRef(!1),
      O = A.useRef(null),
      M = A.useRef(null),
      D = A.useRef(null),
      R = A.useRef(null),
      U = A.useRef(null),
      z = A.useRef(null),
      F = A.useRef(null),
      Z = A.useRef(null),
      { params: H, passedParams: I, rest: Q, events: $ } = PE(m),
      { slides: te, slots: he } = BE(c),
      Me = () => {
        S(!T);
      };
    Object.assign(H.on, {
      _containerClasses(ne, E) {
        v(E);
      },
    });
    const xe = () => {
      (Object.assign(H.on, $), (p = !0));
      const ne = { ...H };
      if (
        (delete ne.wrapperClass,
        (M.current = new wf(ne)),
        M.current.virtual && M.current.params.virtual.enabled)
      ) {
        M.current.virtual.slides = te;
        const E = {
          cache: !1,
          slides: te,
          renderExternal: b,
          renderExternalUpdate: !1,
        };
        (Aa(M.current.params.virtual, E),
          Aa(M.current.originalParams.virtual, E));
      }
    };
    (O.current || xe(), M.current && M.current.on("_beforeBreakpoint", Me));
    const L = () => {
        p ||
          !$ ||
          !M.current ||
          Object.keys($).forEach((ne) => {
            M.current.on(ne, $[ne]);
          });
      },
      K = () => {
        !$ ||
          !M.current ||
          Object.keys($).forEach((ne) => {
            M.current.off(ne, $[ne]);
          });
      };
    (A.useEffect(() => () => {
      M.current && M.current.off("_beforeBreakpoint", Me);
    }),
      A.useEffect(() => {
        !C.current &&
          M.current &&
          (M.current.emitSlidesClasses(), (C.current = !0));
      }),
      Xs(() => {
        if ((i && (i.current = O.current), !!O.current))
          return (
            M.current.destroyed && xe(),
            zE(
              {
                el: O.current,
                nextEl: U.current,
                prevEl: z.current,
                paginationEl: F.current,
                scrollbarEl: Z.current,
                swiper: M.current,
              },
              H,
            ),
            d && !M.current.destroyed && d(M.current),
            () => {
              M.current && !M.current.destroyed && M.current.destroy(!0, !1);
            }
          );
      }, []),
      Xs(() => {
        L();
        const ne = LE(I, D.current, te, R.current, (E) => E.key);
        return (
          (D.current = I),
          (R.current = te),
          ne.length &&
            M.current &&
            !M.current.destroyed &&
            OE({
              swiper: M.current,
              slides: te,
              passedParams: I,
              changedParams: ne,
              nextEl: U.current,
              prevEl: z.current,
              scrollbarEl: Z.current,
              paginationEl: F.current,
            }),
          () => {
            K();
          }
        );
      }),
      Xs(() => {
        kE(M.current);
      }, [y]));
    function W() {
      return H.virtual
        ? VE(M.current, te, y)
        : te.map((ne, E) =>
            Re.cloneElement(ne, { swiper: M.current, swiperSlideIndex: E }),
          );
    }
    return Re.createElement(
      r,
      Ql({ ref: O, className: Cy(`${g}${s ? ` ${s}` : ""}`) }, Q),
      Re.createElement(
        _E.Provider,
        { value: M.current },
        he["container-start"],
        Re.createElement(
          o,
          { className: DE(H.wrapperClass) },
          he["wrapper-start"],
          W(),
          he["wrapper-end"],
        ),
        Ey(H) &&
          Re.createElement(
            Re.Fragment,
            null,
            Re.createElement("div", {
              ref: z,
              className: "swiper-button-prev",
            }),
            Re.createElement("div", {
              ref: U,
              className: "swiper-button-next",
            }),
          ),
        jy(H) &&
          Re.createElement("div", { ref: Z, className: "swiper-scrollbar" }),
        Ay(H) &&
          Re.createElement("div", { ref: F, className: "swiper-pagination" }),
        he["container-end"],
      ),
    );
  });
Dy.displayName = "Swiper";
const Oy = A.forwardRef(function (t, i) {
  let {
    tag: s = "div",
    children: r,
    className: o = "",
    swiper: c,
    zoom: d,
    lazy: m,
    virtualIndex: p,
    swiperSlideIndex: g,
    ...v
  } = t === void 0 ? {} : t;
  const y = A.useRef(null),
    [b, T] = A.useState("swiper-slide"),
    [S, C] = A.useState(!1);
  function O(U, z, F) {
    z === y.current && T(F);
  }
  (Xs(() => {
    if (
      (typeof g < "u" && (y.current.swiperSlideIndex = g),
      i && (i.current = y.current),
      !(!y.current || !c))
    ) {
      if (c.destroyed) {
        b !== "swiper-slide" && T("swiper-slide");
        return;
      }
      return (
        c.on("_slideClass", O),
        () => {
          c && c.off("_slideClass", O);
        }
      );
    }
  }),
    Xs(() => {
      c && y.current && !c.destroyed && T(c.getSlideClasses(y.current));
    }, [c]));
  const M = {
      isActive: b.indexOf("swiper-slide-active") >= 0,
      isVisible: b.indexOf("swiper-slide-visible") >= 0,
      isPrev: b.indexOf("swiper-slide-prev") >= 0,
      isNext: b.indexOf("swiper-slide-next") >= 0,
    },
    D = () => (typeof r == "function" ? r(M) : r),
    R = () => {
      C(!0);
    };
  return Re.createElement(
    s,
    Ql(
      {
        ref: y,
        className: Cy(`${b}${o ? ` ${o}` : ""}`),
        "data-swiper-slide-index": p,
        onLoad: R,
      },
      v,
    ),
    d &&
      Re.createElement(
        ov.Provider,
        { value: M },
        Re.createElement(
          "div",
          {
            className: "swiper-zoom-container",
            "data-swiper-zoom": typeof d == "number" ? d : void 0,
          },
          D(),
          m &&
            !S &&
            Re.createElement("div", { className: "swiper-lazy-preloader" }),
        ),
      ),
    !d &&
      Re.createElement(
        ov.Provider,
        { value: M },
        D(),
        m &&
          !S &&
          Re.createElement("div", { className: "swiper-lazy-preloader" }),
      ),
  );
});
Oy.displayName = "SwiperSlide";
function UE(t) {
  let { swiper: i, extendParams: s, on: r, emit: o, params: c } = t;
  ((i.autoplay = { running: !1, paused: !1, timeLeft: 0 }),
    s({
      autoplay: {
        enabled: !1,
        delay: 3e3,
        waitForTransition: !0,
        disableOnInteraction: !1,
        stopOnLastSlide: !1,
        reverseDirection: !1,
        pauseOnMouseEnter: !1,
      },
    }));
  let d,
    m,
    p = c && c.autoplay ? c.autoplay.delay : 3e3,
    g = c && c.autoplay ? c.autoplay.delay : 3e3,
    v,
    y = new Date().getTime(),
    b,
    T,
    S,
    C,
    O,
    M,
    D;
  function R(W) {
    !i ||
      i.destroyed ||
      !i.wrapperEl ||
      (W.target === i.wrapperEl &&
        (i.wrapperEl.removeEventListener("transitionend", R),
        !(D || (W.detail && W.detail.bySwiperTouchMove)) && Q()));
  }
  const U = () => {
      if (i.destroyed || !i.autoplay.running) return;
      i.autoplay.paused ? (b = !0) : b && ((g = v), (b = !1));
      const W = i.autoplay.paused ? v : y + g - new Date().getTime();
      ((i.autoplay.timeLeft = W),
        o("autoplayTimeLeft", W, W / p),
        (m = requestAnimationFrame(() => {
          U();
        })));
    },
    z = () => {
      let W;
      return (
        i.virtual && i.params.virtual.enabled
          ? (W = i.slides.find((E) =>
              E.classList.contains("swiper-slide-active"),
            ))
          : (W = i.slides[i.activeIndex]),
        W ? parseInt(W.getAttribute("data-swiper-autoplay"), 10) : void 0
      );
    },
    F = (W) => {
      if (i.destroyed || !i.autoplay.running) return;
      (cancelAnimationFrame(m), U());
      let ne = typeof W > "u" ? i.params.autoplay.delay : W;
      ((p = i.params.autoplay.delay), (g = i.params.autoplay.delay));
      const E = z();
      (!Number.isNaN(E) &&
        E > 0 &&
        typeof W > "u" &&
        ((ne = E), (p = E), (g = E)),
        (v = ne));
      const G = i.params.speed,
        ee = () => {
          !i ||
            i.destroyed ||
            (i.params.autoplay.reverseDirection
              ? !i.isBeginning || i.params.loop || i.params.rewind
                ? (i.slidePrev(G, !0, !0), o("autoplay"))
                : i.params.autoplay.stopOnLastSlide ||
                  (i.slideTo(i.slides.length - 1, G, !0, !0), o("autoplay"))
              : !i.isEnd || i.params.loop || i.params.rewind
                ? (i.slideNext(G, !0, !0), o("autoplay"))
                : i.params.autoplay.stopOnLastSlide ||
                  (i.slideTo(0, G, !0, !0), o("autoplay")),
            i.params.cssMode &&
              ((y = new Date().getTime()),
              requestAnimationFrame(() => {
                F();
              })));
        };
      return (
        ne > 0
          ? (clearTimeout(d),
            (d = setTimeout(() => {
              ee();
            }, ne)))
          : requestAnimationFrame(() => {
              ee();
            }),
        ne
      );
    },
    Z = () => {
      ((y = new Date().getTime()),
        (i.autoplay.running = !0),
        F(),
        o("autoplayStart"));
    },
    H = () => {
      ((i.autoplay.running = !1),
        clearTimeout(d),
        cancelAnimationFrame(m),
        o("autoplayStop"));
    },
    I = (W, ne) => {
      if (i.destroyed || !i.autoplay.running) return;
      (clearTimeout(d), W || (M = !0));
      const E = () => {
        (o("autoplayPause"),
          i.params.autoplay.waitForTransition
            ? i.wrapperEl.addEventListener("transitionend", R)
            : Q());
      };
      if (((i.autoplay.paused = !0), ne)) {
        (O && (v = i.params.autoplay.delay), (O = !1), E());
        return;
      }
      ((v = (v || i.params.autoplay.delay) - (new Date().getTime() - y)),
        !(i.isEnd && v < 0 && !i.params.loop) && (v < 0 && (v = 0), E()));
    },
    Q = () => {
      (i.isEnd && v < 0 && !i.params.loop) ||
        i.destroyed ||
        !i.autoplay.running ||
        ((y = new Date().getTime()),
        M ? ((M = !1), F(v)) : F(),
        (i.autoplay.paused = !1),
        o("autoplayResume"));
    },
    $ = () => {
      if (i.destroyed || !i.autoplay.running) return;
      const W = an();
      (W.visibilityState === "hidden" && ((M = !0), I(!0)),
        W.visibilityState === "visible" && Q());
    },
    te = (W) => {
      W.pointerType === "mouse" &&
        ((M = !0), (D = !0), !(i.animating || i.autoplay.paused) && I(!0));
    },
    he = (W) => {
      W.pointerType === "mouse" && ((D = !1), i.autoplay.paused && Q());
    },
    Me = () => {
      i.params.autoplay.pauseOnMouseEnter &&
        (i.el.addEventListener("pointerenter", te),
        i.el.addEventListener("pointerleave", he));
    },
    xe = () => {
      i.el &&
        typeof i.el != "string" &&
        (i.el.removeEventListener("pointerenter", te),
        i.el.removeEventListener("pointerleave", he));
    },
    L = () => {
      an().addEventListener("visibilitychange", $);
    },
    K = () => {
      an().removeEventListener("visibilitychange", $);
    };
  (r("init", () => {
    i.params.autoplay.enabled && (Me(), L(), Z());
  }),
    r("destroy", () => {
      (xe(), K(), i.autoplay.running && H());
    }),
    r("_freeModeStaticRelease", () => {
      (S || M) && Q();
    }),
    r("_freeModeNoMomentumRelease", () => {
      i.params.autoplay.disableOnInteraction ? H() : I(!0, !0);
    }),
    r("beforeTransitionStart", (W, ne, E) => {
      i.destroyed ||
        !i.autoplay.running ||
        (E || !i.params.autoplay.disableOnInteraction ? I(!0, !0) : H());
    }),
    r("sliderFirstMove", () => {
      if (!(i.destroyed || !i.autoplay.running)) {
        if (i.params.autoplay.disableOnInteraction) {
          H();
          return;
        }
        ((T = !0),
          (S = !1),
          (M = !1),
          (C = setTimeout(() => {
            ((M = !0), (S = !0), I(!0));
          }, 200)));
      }
    }),
    r("touchEnd", () => {
      if (!(i.destroyed || !i.autoplay.running || !T)) {
        if (
          (clearTimeout(C),
          clearTimeout(d),
          i.params.autoplay.disableOnInteraction)
        ) {
          ((S = !1), (T = !1));
          return;
        }
        (S && i.params.cssMode && Q(), (S = !1), (T = !1));
      }
    }),
    r("slideChange", () => {
      i.destroyed || !i.autoplay.running || (O = !0);
    }),
    Object.assign(i.autoplay, { start: Z, stop: H, pause: I, resume: Q }));
}
const cv = [
    { name: "Ravindra Singh", position: "Founder & CEO", linkedin: "#" },
    { name: "Sunita Mehra", position: "Operations Manager", linkedin: "#" },
    { name: "Deepak Chauhan", position: "Logistics Head", linkedin: "#" },
    { name: "Neha Soni", position: "Customer Relations", linkedin: "#" },
    { name: "Vikas Yadav", position: "Packaging Supervisor", linkedin: "#" },
    { name: "Kiran Patel", position: "Accounts & Finance", linkedin: "#" },
  ],
  HE = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  },
  Us = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  },
  GE = {
    animate: { y: [0, -10, 0] },
    transition: { duration: 3, repeat: 1 / 0, ease: "easeInOut" },
  };
function qE() {
  return h.jsxs("section", {
    className:
      "py-20 px-4 md:px-20 bg-gradient-to-br from-[#f5f2ef] via-[#e9dbd5] to-[#ffffff] text-[#0B1F3A] relative overflow-hidden",
    children: [
      h.jsxs(oe.div, {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: !0 },
        variants: HE,
        className: "relative z-10 w-full mx-auto text-center",
        children: [
          h.jsx(oe.h4, {
            variants: Us,
            className: "text-[#B21B27] font-semibold mb-2 text-md uppercase",
            children: "Dedicated Team",
          }),
          h.jsx(oe.h2, {
            variants: Us,
            className:
              "text-4xl md:text-6xl font-[Great_Vibes] text-[#B21B27] mb-4",
            children: "Meet Our Team",
          }),
          h.jsx(oe.p, {
            variants: Us,
            className: "text-[#0B1F3A] max-w-3xl mx-auto mb-8 text-lg",
            children:
              "The professionals at Gurukirpa Relocation bring passion, experience, and commitment to make your moving journey smooth, safe, and stress-free.",
          }),
          h.jsxs(oe.div, {
            variants: Us,
            className: "flex flex-wrap justify-center gap-6 mb-12",
            children: [
              h.jsx(Ie, {
                to: "/contact",
                children: h.jsx("button", {
                  className:
                    "bg-gradient-to-r from-[#B21B27] to-[#0B1F3A] text-white px-7 py-3 rounded-full hover:from-[#98131f] hover:to-[#0A1630] transition text-lg shadow-lg",
                  children: "Get Started",
                }),
              }),
              h.jsx(Ie, {
                to: "/services",
                children: h.jsx("button", {
                  className:
                    "border border-[#B21B27] text-[#B21B27] px-7 py-3 rounded-full hover:bg-[#B21B27] hover:text-white transition text-lg shadow-lg",
                  children: "Explore Services",
                }),
              }),
            ],
          }),
        ],
      }),
      h.jsx("div", {
        className: "md:hidden relative z-10",
        children: h.jsx(Dy, {
          spaceBetween: 20,
          slidesPerView: 1,
          loop: !0,
          autoplay: { delay: 3e3, disableOnInteraction: !1 },
          modules: [UE],
          children: cv.map((t, i) =>
            h.jsx(Oy, { children: h.jsx(uv, { member: t }) }, i),
          ),
        }),
      }),
      h.jsx("div", {
        className:
          "hidden md:flex flex-wrap justify-center gap-10 relative z-10",
        children: cv.map((t, i) => h.jsx(uv, { member: t }, i)),
      }),
    ],
  });
}
function uv({ member: t }) {
  return h.jsxs(oe.div, {
    variants: Us,
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: !0 },
    whileHover: { scale: 1.08, transition: { duration: 0.3 } },
    className: "flex flex-col items-center space-y-3",
    children: [
      h.jsx(oe.div, {
        ...GE,
        className:
          "w-28 h-28 rounded-full border-2 border-[#B21B27] shadow-xl flex items-center justify-center bg-[#0B1F3A]/10",
        children: h.jsx(Q6, { className: "text-6xl text-[#B21B27]" }),
      }),
      h.jsx("h4", { className: "font-semibold text-2xl", children: t.name }),
      h.jsx("p", { className: "text-base", children: t.position }),
      h.jsx("div", {
        className:
          "flex gap-6 text-2xl text-[#0B1F3A] hover:text-[#B21B27] transition",
        children: h.jsx("a", {
          href: t.linkedin,
          target: "_blank",
          rel: "noopener noreferrer",
          children: h.jsx(R6, {}),
        }),
      }),
    ],
  });
}
const YE = "https://www.gkpackers.in/assets/aboutguru-gM-_a5tp.jpg";
function IE() {
  return h.jsxs("section", {
    className:
      "relative h-[80vh] bg-cover bg-center flex items-center justify-center",
    style: { backgroundImage: `url(${YE})` },
    children: [
      h.jsx("div", { className: "absolute inset-0" }),
      h.jsxs("div", {
        className: "relative z-10 px-6 md:px-16 max-w-3xl text-left text-black",
        children: [
          h.jsx(oe.h2, {
            initial: { opacity: 0, y: -20 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            className:
              "text-sm md:text-lg text-center tracking-wider uppercase text-gray-800 mb-2",
            children: "Your Trusted Relocation Partner",
          }),
          h.jsxs(oe.h1, {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            className:
              "text-4xl md:text-5xl text-center font-extrabold leading-snug text-black",
            children: [
              "Seamless Relocation with ",
              h.jsx("span", {
                className: "text-[#C62828]",
                children: "Gurukirpa",
              }),
              h.jsx("br", {}),
              "Packers & Movers",
            ],
          }),
          h.jsx(oe.p, {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.2 },
            className:
              "mt-5 text-base text-center md:text-lg text-gray-800 leading-relaxed",
            children:
              "With over a decade of experience, Gurukirpa Relocation is your go-to partner for secure and hassle-free moving. Whether it's residential or commercial, we ensure precision handling, timely delivery, and utmost care of your belongings — because we move more than just boxes, we move trust.",
          }),
          h.jsx(oe.div, {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.7, delay: 0.4 },
            className: "mt-8 flex justify-center",
          }),
        ],
      }),
    ],
  });
}
const XE = () =>
  h.jsxs(h.Fragment, {
    children: [
      h.jsx(IE, {}),
      h.jsx(oM, {}),
      h.jsx(cM, {}),
      h.jsx(uM, {}),
      h.jsx(qE, {}),
      h.jsx(xf, {}),
    ],
  });
function FE(t) {
  return de({
    attr: { viewBox: "0 0 1024 1024" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M928 160H96c-17.7 0-32 14.3-32 32v640c0 17.7 14.3 32 32 32h832c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32zm-40 110.8V792H136V270.8l-27.6-21.5 39.3-50.5 42.8 33.3h643.1l42.8-33.3 39.3 50.5-27.7 21.5zM833.6 232L512 482 190.4 232l-42.8-33.3-39.3 50.5 27.6 21.5 341.6 265.6a55.99 55.99 0 0 0 68.7 0L888 270.8l27.6-21.5-39.3-50.5-42.7 33.2z",
        },
        child: [],
      },
    ],
  })(t);
}
function KE(t) {
  return de({
    attr: { viewBox: "0 0 24 24" },
    child: [
      {
        tag: "path",
        attr: {
          d: "M12 14c2.206 0 4-1.794 4-4s-1.794-4-4-4-4 1.794-4 4 1.794 4 4 4zm0-6c1.103 0 2 .897 2 2s-.897 2-2 2-2-.897-2-2 .897-2 2-2z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M11.42 21.814a.998.998 0 0 0 1.16 0C12.884 21.599 20.029 16.44 20 10c0-4.411-3.589-8-8-8S4 5.589 4 9.995c-.029 6.445 7.116 11.604 7.42 11.819zM12 4c3.309 0 6 2.691 6 6.005.021 4.438-4.388 8.423-6 9.73-1.611-1.308-6.021-5.294-6-9.735 0-3.309 2.691-6 6-6z",
        },
        child: [],
      },
    ],
  })(t);
}
const ZE = () =>
    h.jsxs("section", {
      className:
        "w-full bg-gradient-to-br from-[#f3f3f3] via-[#e0f7ec] to-[#f3f5f3] py-16 px-6",
      children: [
        h.jsxs("div", {
          className: "text-center mb-10",
          children: [
            h.jsx("h2", {
              className:
                "text-4xl md:text-5xl font-bold text-red-800 font-[Poppins] mb-3",
              children: '"Your Trusted Move Starts Here"',
            }),
            h.jsx("p", {
              className: "text-lg md:text-xl text-[#1B2A41] font-medium",
              children:
                "Visit our office — We’re just one move away from your destination.",
            }),
          ],
        }),
        h.jsx("div", {
          className:
            "max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-[#B21B27]",
          children: h.jsx("iframe", {
            src: "https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d117713.04385296108!2d75.82747098756897!3d22.78272004475569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x39631de49c48564b%3A0xeb29a2ec04436b3!2sGround%20Floor%2C%20Shop%20No%2C%2075%2F1%2C%20Talab%20Rd%2C%20opposite%20Teja%20Ji%20Maharaz%20Temple%2C%20Dewas%20Naka%2C%20Lasudia%20Mori%2C%20Indore%2C%20Madhya%20Pradesh%20452010!3m2!1d22.7827412!2d75.9098726!5e0!3m2!1sen!2sin!4v1754914281463!5m2!1sen!2sin",
            width: "100%",
            height: "500",
            style: { border: 0 },
            allowFullScreen: "",
            loading: "lazy",
            referrerPolicy: "no-referrer-when-downgrade",
            title: "Gurukirpa Relocation pavker and Mover",
          }),
        }),
      ],
    });
const sF = "helpgurukriparelocation@gmail.com";
function uF({ subject: t, sourcePage: i }) {
  const [s, r] = A.useState(!1),
    [o, c] = A.useState(null),
    d = A.useRef(!1),
    m = async (p) => {
      if ((p.preventDefault(), d.current)) return;
      const g = p.currentTarget;
      if (!g.checkValidity()) {
        g.reportValidity();
        return;
      }
      ((d.current = !0), r(!0), c(null));
      try {
        const v = new FormData(g),
          y = {};
        (v.forEach((b, T) => {
          T.startsWith("_") || (y[T] = typeof b == "string" ? b.trim() : b);
        }),
          (y._subject = t),
          (y._template = "table"),
          (y._captcha = "false"),
          (y.sourcePage = i),
          y.email && (y._replyto = y.email));
        const b = await fetch(`https://formsubmit.co/ajax/${sF}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(y),
          }),
          T = await b.json().catch(() => ({}));
        if (!b.ok || (T && T.success !== !0 && T.success !== "true"))
          throw new Error(
            (T && T.message) ||
              "Unable to submit your enquiry right now. Please try again or call +91 7440223233.",
          );
        (g.reset(),
          c({
            type: "success",
            text: "Thank you! Your enquiry has been submitted successfully. Our team will contact you shortly.",
          }));
      } catch (v) {
        c({
          type: "error",
          text:
            (v && v.message) ||
            "Network error while sending your enquiry. Please try again or call +91 7440223233.",
        });
      } finally {
        ((d.current = !1), r(!1));
      }
    };
  return { submitting: s, status: o, setStatus: c, handleSubmit: m };
}
const QE = () => {
  const { submitting: t, status: i, handleSubmit: s } = uF({
    subject: "New Contact Enquiry - Gurukirpa Relocation",
    sourcePage: "Contact Us Page",
  });
  return h.jsxs(h.Fragment, {
      children: [
        h.jsxs("section", {
          className:
            "w-full bg-gradient-to-b from-[#f5f2ef] via-[#e9dbd5] to-[#f3decc] font-sans py-1",
          children: [
            h.jsxs("div", {
              className:
                "w-full bg-[#B21B27] text-white text-center px-6 py-20 relative overflow-hidden",
              children: [
                h.jsx("h1", {
                  className: "text-5xl md:text-6xl font-[Great_Vibes] mb-4",
                  children: "We’d Love To Hear From You",
                }),
                h.jsx("p", {
                  className:
                    "text-lg md:text-xl max-w-3xl mx-auto text-white/90",
                  children:
                    "Whether you have a question about services, partnerships, or anything else — our team is ready to assist.",
                }),
                h.jsx("div", {
                  className:
                    "absolute w-64 h-64 bg-white opacity-20 rounded-full bottom-[-80px] right-[-80px] z-0",
                }),
              ],
            }),
            h.jsxs("div", {
              className:
                "max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl mt-[-60px] z-10 relative flex flex-col md:flex-row overflow-hidden px-6 md:px-12 py-12 md:py-16",
              children: [
                h.jsxs("div", {
                  className:
                    "bg-[#B21B27] text-white px-8 py-12 relative md:w-1/2 w-full rounded-2xl md:rounded-r-none",
                  children: [
                    h.jsx("h3", {
                      className: "text-2xl font-bold mb-4",
                      children: "Contact Information",
                    }),
                    h.jsx("p", {
                      className: "text-white/90 text-base mb-6",
                      children:
                        "We’re here to help and answer any question you might have.",
                    }),
                    h.jsxs("div", {
                      className: "flex items-start gap-4 text-base mb-4",
                      children: [
                        h.jsx(ST, { className: "mt-1 text-white text-2xl" }),
                        h.jsxs("div", {
                          className: "flex flex-col gap-1",
                          children: [
                            h.jsx("a", {
                              href: "tel:+917440223233",
                              className: "hover:underline",
                              children: "+91 7440223233",
                            }),
                            h.jsx("a", {
                              href: "tel:+919009078333",
                              className: "hover:underline",
                              children: "+91 9009078333",
                            }),
                          ],
                        }),
                      ],
                    }),
                    h.jsxs("div", {
                      className: "flex items-start gap-4 text-base mb-4",
                      children: [
                        h.jsx(FE, { className: "mt-1 text-white text-2xl" }),
                        h.jsxs("div", {
                          children: [
                            "Info@gkpackers.in ",
                            h.jsx("br", {}),
                            "gkpackers@gmail.com ",
                            h.jsx("br", {}),
                            "helpgurukriparelocation@gmail.com",
                          ],
                        }),
                      ],
                    }),
                    h.jsxs("div", {
                      className: "flex items-start gap-4 text-base mb-4",
                      children: [
                        h.jsx(KE, { className: "mt-1 text-white text-2xl" }),
                        h.jsxs("div", {
                          children: [
                            "Shop No. 75/1, Ground Floor, Lasudia Mori, Opp. Teja Ji Maharaz Temple, ",
                            h.jsx("br", {}),
                            "Talab Road, Dewas Naka, Indore, Madhya Pradesh 453771, India",
                          ],
                        }),
                      ],
                    }),
                    h.jsxs("p", {
                      className: "text-white/80 text-sm mt-4",
                      children: [
                        "GST No: 23AEBPT8935L1Z0 ",
                        h.jsx("br", {}),
                        "UDYAM: UDYAM-MP-23-0026241",
                      ],
                    }),
                    h.jsx("div", {
                      className:
                        "absolute w-80 h-80 bg-white opacity-20 rounded-full bottom-[-100px] right-[-100px] z-0",
                    }),
                  ],
                }),
                h.jsx("div", {
                  className: "px-8 py-12 md:w-1/2 w-full",
                  children: h.jsxs("form", {
                    className: "w-full",
                    action: `https://formsubmit.co/${sF}`,
                    method: "POST",
                    onSubmit: s,
                    children: [
                      h.jsx("input", {
                        type: "hidden",
                        name: "_subject",
                        value: "New Contact Enquiry - Gurukirpa Relocation",
                      }),
                      h.jsx("input", {
                        type: "hidden",
                        name: "_template",
                        value: "table",
                      }),
                      h.jsx("input", {
                        type: "hidden",
                        name: "_captcha",
                        value: "false",
                      }),
                      h.jsx("input", {
                        type: "hidden",
                        name: "_next",
                        value:
                          typeof window < "u"
                            ? window.location.origin
                            : "https://gkpackers.in",
                      }),
                      h.jsxs("div", {
                        className: "flex flex-col md:flex-row gap-8 mb-8",
                        children: [
                          h.jsxs("div", {
                            className: "flex-1",
                            children: [
                              h.jsx("label", {
                                className: "block text-lg text-gray-700 mb-2",
                                children: "Your Name",
                              }),
                              h.jsx("input", {
                                type: "text",
                                name: "name",
                                required: !0,
                                placeholder: "John Doe",
                                className:
                                  "w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base",
                              }),
                            ],
                          }),
                          h.jsxs("div", {
                            className: "flex-1",
                            children: [
                              h.jsx("label", {
                                className: "block text-lg text-gray-700 mb-2",
                                children: "Your Email",
                              }),
                              h.jsx("input", {
                                type: "email",
                                name: "email",
                                required: !0,
                                placeholder: "you@example.com",
                                className:
                                  "w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base",
                              }),
                            ],
                          }),
                        ],
                      }),
                      h.jsxs("div", {
                        className: "mb-8",
                        children: [
                          h.jsx("label", {
                            className: "block text-lg text-gray-700 mb-2",
                            children: "Mobile Number",
                          }),
                          h.jsx("input", {
                            type: "tel",
                            name: "phone",
                            required: !0,
                            placeholder: "+91 7440223233",
                            pattern: "[+]?[0-9\\s-]{10,15}",
                            title: "Enter a valid 10-digit mobile number",
                            className:
                              "w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base",
                          }),
                        ],
                      }),
                      h.jsxs("div", {
                        className: "mb-8",
                        children: [
                          h.jsx("label", {
                            className: "block text-lg text-gray-700 mb-2",
                            children: "Your Subject",
                          }),
                          h.jsx("input", {
                            type: "text",
                            name: "subject",
                            required: !0,
                            placeholder: "How can we help you?",
                            className:
                              "w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base",
                          }),
                        ],
                      }),
                      h.jsxs("div", {
                        className: "flex flex-col md:flex-row gap-8 mb-8",
                        children: [
                          h.jsxs("div", {
                            className: "flex-1",
                            children: [
                              h.jsx("label", {
                                className: "block text-lg text-gray-700 mb-2",
                                children: "From",
                              }),
                              h.jsx("input", {
                                type: "text",
                                name: "from",
                                required: !0,
                                placeholder: "Starting Location",
                                className:
                                  "w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base",
                              }),
                            ],
                          }),
                          h.jsxs("div", {
                            className: "flex-1",
                            children: [
                              h.jsx("label", {
                                className: "block text-lg text-gray-700 mb-2",
                                children: "To",
                              }),
                              h.jsx("input", {
                                type: "text",
                                name: "to",
                                required: !0,
                                placeholder: "Destination",
                                className:
                                  "w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base",
                              }),
                            ],
                          }),
                        ],
                      }),
                      h.jsxs("div", {
                        className: "mb-8",
                        children: [
                          h.jsx("label", {
                            className: "block text-lg text-gray-700 mb-2",
                            children: "Message",
                          }),
                          h.jsx("textarea", {
                            rows: "5",
                            name: "message",
                            required: !0,
                            placeholder: "Write your message here",
                            className:
                              "w-full border-b-2 border-gray-300 focus:border-[#B21B27] outline-none py-3 text-base resize-none",
                          }),
                        ],
                      }),
                      i &&
                        h.jsx("div", {
                          role: "status",
                          className: `mb-4 ${i.type === "success" ? "form-status-success" : "form-status-error"}`,
                          children: i.text,
                        }),
                      h.jsx("div", {
                        children: h.jsx("button", {
                          type: "submit",
                          disabled: t,
                          className: `bg-[#B21B27] text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-[#98131f] transition duration-300 ${t ? "form-submit-disabled" : ""}`,
                          children: t ? "Sending..." : "Send Message",
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
          ],
        }),
        h.jsx(ZE, {}),
      ],
    });
};
const WE = "https://www.gkpackers.in/assets/galleryhero-D2DewebF.jpg";
function $E() {
  return h.jsxs("section", {
    className:
      "relative w-full h-[75vh] flex items-center justify-start text-white overflow-hidden font-[Poppins] px-6 md:px-16",
    children: [
      h.jsx("div", {
        className: "absolute inset-0 bg-cover bg-center",
        style: { backgroundImage: `url(${WE})`, filter: "brightness(0.4)" },
      }),
      h.jsxs(oe.div, {
        initial: { opacity: 0, x: -30 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 1 },
        className: "relative z-10 max-w-3xl text-left",
        children: [
          h.jsxs(oe.h1, {
            initial: { opacity: 0, x: -20 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.3, duration: 1 },
            className:
              "text-4xl md:text-5xl font-extrabold leading-tight text-white",
            children: [
              "Discover the Journey of",
              " ",
              h.jsx("span", {
                className: "text-[#C62828]",
                children: "Seamless Relocation",
              }),
            ],
          }),
          h.jsx(oe.p, {
            initial: { opacity: 0, x: -20 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.6, duration: 1 },
            className: "mt-4 text-lg md:text-xl text-gray-200 leading-relaxed",
            children:
              "Explore the visual story of trust, care, and commitment through our relocation services. Every picture speaks of dedication, safety, and customer satisfaction at Gurukirpa Packers & Movers.",
          }),
          h.jsx(oe.div, {
            initial: { opacity: 0, x: -20 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.9, duration: 1 },
            className: "mt-6",
            children: h.jsx("button", {
              type: "button",
              onClick: () => {
                const el = document.getElementById("gallery-grid");
                el && el.scrollIntoView({ behavior: "smooth" });
              },
              className:
                "bg-[#C62828] hover:bg-[#a91d1d] text-white px-6 py-3 rounded-md font-semibold shadow-md transition duration-300",
              children: "View Our Gallery",
            }),
          }),
        ],
      }),
    ],
  });
}
const JE = "https://www.gkpackers.in/assets/img1-Dyw_WFJ6.jpg",
  e5 = "https://www.gkpackers.in/assets/img2-4uMpjyAu.jpg",
  t5 = "https://www.gkpackers.in/assets/img3-D7p6WK8o.jpg",
  n5 = "https://www.gkpackers.in/assets/img4-DqjJ9sC8.jpg",
  i5 = "https://www.gkpackers.in/assets/img5-DkNZLgyR.jpg",
  a5 = "https://www.gkpackers.in/assets/img6-BUnZcTgE.jpg",
  s5 = "https://www.gkpackers.in/assets/img7-ClEHdRES.jpg",
  r5 = "https://www.gkpackers.in/assets/h3-CWF4Pgds.avif",
  Ni = [JE, e5, t5, n5, i5, a5, s5, uy, py, r5, "/assets/gallery-1.jpeg","/assets/gallery-2.jpeg","/assets/gallery-3.jpeg","/assets/gallery-4.jpeg","/assets/gallery-5.jpeg","/assets/gallery-6.jpeg","/assets/gallery-7.jpeg","/assets/gallery-8.jpeg","/assets/gallery-9.jpeg","/assets/video.mp4"];
function l5() {
  const [t, i] = A.useState(null),
    [s, r] = A.useState(null),
    [u, f] = A.useState(!1),
    v = (p) => typeof p == "string" && p.toLowerCase().endsWith(".mp4"),
    o = (p) => {
      (f(!1), i(Ni[p]), r(p));
    },
    c = () => {
      (f(!1), i(null), r(null));
    },
    d = () => {
      (f(!1),
        r((p) => {
          const g = (p - 1 + Ni.length) % Ni.length;
          return (i(Ni[g]), g);
        }));
    },
    m = () => {
      (f(!1),
        r((p) => {
          const g = (p + 1) % Ni.length;
          return (i(Ni[g]), g);
        }));
    };
  return h.jsxs(h.Fragment, {
    children: [
      h.jsx($E, {}),
      h.jsxs("section", {
        className:
          "relative py-10 px-6 bg-[#e9e6e6] font-[Poppins] text-white overflow-hidden",
        children: [
          h.jsxs("div", {
            className: "absolute inset-0 z-0 pointer-events-none",
            children: [
              h.jsx("svg", {
                className:
                  "absolute w-[400px] h-[400px] opacity-10 animate-pulse top-10 left-10",
                fill: "none",
                stroke: "#C62828",
                strokeWidth: "2",
                children: h.jsx("circle", { cx: "200", cy: "200", r: "180" }),
              }),
              h.jsx("svg", {
                className:
                  "absolute w-[300px] h-[300px] opacity-10 animate-spin-slow bottom-10 right-10",
                fill: "none",
                stroke: "#FFF",
                strokeWidth: "1",
                children: h.jsx("circle", { cx: "150", cy: "150", r: "140" }),
              }),
            ],
          }),
          h.jsxs(oe.div, {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: !0 },
            transition: { duration: 0.6 },
            className: "relative z-10 text-center mb-4",
            children: [
              h.jsx("h2", {
                className:
                  "text-5xl font-extrabold text-[#C62828] drop-shadow-md",
                children: "Our Gallery",
              }),
              h.jsx("p", {
                className: "text-gray-900 mt-4 max-w-3xl mx-auto",
                children:
                  "A glimpse into our operations, team, and seamless relocation services that reflect trust and excellence.",
              }),
            ],
          }),
          h.jsx("div", {
            id: "gallery-grid",
            className:
              "relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6",
            children: Ni.map((p, g) =>
              h.jsxs(
                oe.div,
                {
                  className:
                    "group relative overflow-hidden rounded-xl shadow-xl cursor-pointer",
                  whileHover: { scale: 1.03 },
                  onClick: () => o(g),
                  children: v(p)
                    ? [
                        h.jsxs("video", {
                          preload: "metadata",
                          muted: !0,
                          playsInline: !0,
                          "aria-label": `Gallery Video ${g + 1}`,
                          className: "gallery-video-thumb",
                          children: [
                            h.jsx("source", {
                              src: `${p}#t=0.5`,
                              type: "video/mp4",
                            }),
                            "Your browser does not support HTML5 video.",
                          ],
                        }),
                        h.jsxs("div", {
                          className: "gallery-video-overlay",
                          children: [
                            h.jsx("div", {
                              className: "gallery-play-btn",
                              children: h.jsx("svg", {
                                viewBox: "0 0 24 24",
                                fill: "currentColor",
                                className: "gallery-play-icon",
                                "aria-hidden": "true",
                                children: h.jsx("path", { d: "M8 5v14l11-7z" }),
                              }),
                            }),
                            h.jsx("span", {
                              className:
                                "text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                              children: "Play Video",
                            }),
                          ],
                        }),
                      ]
                    : [
                        h.jsx("img", {
                          src: p,
                          alt: `Gallery ${g + 1}`,
                          className:
                            "w-full h-64 object-cover transition-transform duration-300",
                        }),
                        h.jsx("div", {
                          className:
                            "absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center",
                          children: h.jsx("span", {
                            className: "text-white text-lg font-semibold",
                            children: "View Image",
                          }),
                        }),
                      ],
                },
                g,
              ),
            ),
          }),
          h.jsx(Rn, {
            children:
              t &&
              h.jsx(oe.div, {
                className:
                  "fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                onClick: c,
                children: h.jsxs(
                  oe.div,
                  {
                    className: "relative w-full max-w-5xl mx-auto",
                    initial: { scale: 0.9, opacity: 0 },
                    animate: { scale: 1, opacity: 1 },
                    exit: { scale: 0.9, opacity: 0 },
                    transition: { duration: 0.3 },
                    onClick: (p) => p.stopPropagation(),
                    children: [
                      v(t)
                        ? u
                          ? h.jsx("div", {
                              className:
                                "w-full h-64 bg-gray-900 text-white rounded-xl flex items-center justify-center p-6 text-center text-sm",
                              children:
                                "Unable to load video. Please try again later.",
                            })
                          : h.jsxs("video", {
                              controls: !0,
                              playsInline: !0,
                              preload: "metadata",
                              onError: () => f(!0),
                              className: "gallery-video",
                              children: [
                                h.jsx("source", { src: t, type: "video/mp4" }),
                                "Your browser does not support HTML5 video.",
                              ],
                            })
                        : h.jsx("img", {
                            src: t,
                            alt: "Enlarged",
                            className:
                              "w-full max-h-[80vh] object-contain rounded-xl",
                          }),
                      h.jsx("button", {
                        className:
                          "absolute top-3 right-3 z-10 text-white text-xl bg-red-700 hover:bg-red-600 p-2 rounded-full transition",
                        onClick: c,
                        children: h.jsx(oy, {}),
                      }),
                      h.jsx("button", {
                        className:
                          "absolute left-3 top-1/2 -translate-y-1/2 z-10 text-white text-xl bg-black/50 hover:bg-[#C62828] p-2 rounded-full transition",
                        onClick: d,
                        children: h.jsx(z6, {}),
                      }),
                      h.jsx("button", {
                        className:
                          "absolute right-3 top-1/2 -translate-y-1/2 z-10 text-white text-xl bg-black/50 hover:bg-[#C62828] p-2 rounded-full transition",
                        onClick: m,
                        children: h.jsx(L6, {}),
                      }),
                    ],
                  },
                  t,
                ),
              }),
          }),
        ],
      }),
    ],
  });
}
const o5 = "https://www.gkpackers.in/assets/car1-CAw2ePdA.avif",
  c5 = "https://www.gkpackers.in/assets/cargo-cbJJ0OTi.jpg",
  u5 = "https://www.gkpackers.in/assets/local-hcxd65TN.jpg",
  d5 = "https://www.gkpackers.in/assets/cargo2-DgijbCPT.jpg",
  f5 = "https://www.gkpackers.in/assets/risk-DZdA3f9Y.jpg",
  h5 = "https://www.gkpackers.in/assets/ware-D5EgLOHy.jpg",
  Cd = [
    {
      category: "Relocation Services",
      description:
        "Experience stress-free relocation with Gurukirpa Relocation. Whether you're moving across the city or across borders, we handle your relocation with unmatched professionalism, personalized care, and real-time tracking to ensure your move is smooth, safe, and timely.",
      subServices: [
        "International Relocation Services",
        "Domestic Relocation Service",
        "Door To Door Relocation Services",
        "Commercial Relocation Service",
        "Office Relocation Services",
      ],
      image: _s,
      whyChoose:
        "Our team is trained to handle every aspect of your move with precision. We provide personalized consultation, pre-move survey, secure packing, and seamless door-to-door delivery. Our relocation experts ensure no delays and zero damage.",
      superiority:
        "24x7 customer support, live GPS tracking, insured services, and a 98% customer satisfaction rate make Gurukirpa the top choice in the relocation industry.",
    },
    {
      category: "Transportation Services",
      description:
        "We offer end-to-end, secure transportation solutions for household goods, bikes, cars, and industrial cargo. Our trained team ensures timely pickup, careful handling, and on-time delivery, backed by GPS-enabled tracking for total peace of mind.",
      subServices: [
        "Household Item Transportation Services",
        "Bike Transport Service",
        "Packaging Moving Transport Services",
        "Car Transportation Services",
        "Goods Transport Services",
      ],
      image: o5,
      whyChoose:
        "From small parcels to heavy cargo, we have a fleet of well-maintained trucks and professional handlers to ensure fast, damage-free delivery across India.",
      superiority:
        "Our transport services are powered by real-time GPS tracking, dedicated coordinators, and ISO-certified safety protocols.",
    },
    {
      category: "Loading Services",
      description:
        "Our team uses the latest tools and professional techniques to load and unload your belongings with precision and safety. We ensure zero damage, optimized space usage, and quick operations at both source and destination.",
      subServices: ["Goods Loading Service", "Loading Unloading Services"],
      image: c5,
      whyChoose:
        "We use advanced loading equipment like hydraulic lifters and ramps for heavy items. Our expert team minimizes risk of item damage.",
      superiority:
        "Each mover is trained in space optimization and manual handling safety protocols, making our loading process one of the best in class.",
    },
    {
      category: "Packaging Services",
      description:
        "We use multi-layered, high-grade packing materials like bubble wrap, corrugated boxes, and stretch film to provide the highest level of safety. From fragile glassware to bulky furniture, we pack everything to perfection.",
      subServices: [
        "Corrugated Box Packing Services",
        "Transport Packaging Services",
      ],
      image: dy,
      whyChoose:
        "We understand that every item is unique, so we apply customized packaging methods based on material type, fragility, and destination.",
      superiority:
        "We use international-grade packing materials and double-inspection system to ensure goods are transit-ready and safe.",
    },
    {
      category: "Local Shifting Services",
      description:
        "Relocate within your city with ease. Our quick, affordable, and reliable local shifting services are handled by experts who know your area well. Get same-day moving solutions without stress or delays.",
      subServices: ["Local Shifting Services"],
      image: u5,
      whyChoose:
        "We have local route experts who complete intra-city moves within hours using compact transport vehicles and local labor support.",
      superiority:
        "Affordable pricing, lightning-fast service, and personalized coordination make us the top local mover in your city.",
    },
    {
      category: "Project Cargo Service",
      description:
        "From oversized machinery to complex project cargo, we offer complete logistics planning, special equipment, and expert handling to ensure every project is delivered on-time and intact—no matter the size or challenge.",
      subServices: ["Logistic Cargo Service"],
      image: d5,
      whyChoose:
        "We manage permits, escorts, heavy-duty cranes, and every logistic challenge with precision planning for project-level shipping.",
      superiority:
        "Our project cargo division is led by logistics veterans and backed by global-grade technology and tracking tools.",
    },
    {
      category: "Risk Management Services",
      description:
        "Your valuables deserve the best protection. With our comprehensive risk protection coverage, you’re insured against unforeseen incidents during transit. We value your trust, and we protect your assets like our own.",
      subServices: ["Risk Protection Coverage"],
      image: f5,
      whyChoose:
        "We provide optional insurance plans, claim support, and in-transit damage coverage to protect your items from risk.",
      superiority:
        "We are one of the few relocation companies offering zero-deductible, all-risk coverage for both domestic and international moves.",
    },
    {
      category: "Goods Warehousing Service",
      description:
        "Need temporary or long-term storage? Our spacious, climate-controlled, and CCTV-monitored warehouses ensure your goods remain safe, dust-free, and damage-free. Flexible plans available for all business and personal needs.",
      subServices: ["Goods Warehousing Service"],
      image: h5,
      whyChoose:
        "Our warehousing spaces are equipped with round-the-clock surveillance, climate-control options, and fire-safety systems.",
      superiority:
        "We provide inventory reports, itemized tagging, and temperature control — trusted by corporates and individuals alike.",
    },
  ];
function Py({ title: t, onClose: i }) {
  return h.jsx("div", {
    className:
      "fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60",
    children: h.jsxs("div", {
      className:
        "bg-white text-gray-900 rounded-lg shadow-xl w-full max-w-xl p-6",
      children: [
        h.jsxs("div", {
          className: "flex justify-between items-center mb-4",
          children: [
            h.jsx("h3", {
              className: "text-xl font-bold text-red-600",
              children: t,
            }),
            h.jsx("button", {
              onClick: i,
              className: "text-gray-500 hover:text-red-600",
              children: "✕",
            }),
          ],
        }),
        h.jsx("div", {
          className: "text-gray-700",
          children: h.jsxs("p", {
            children: [
              h.jsx("strong", { children: t }),
              " is one of our specialized offerings under the Gurukirpa Relocation umbrella. We ensure that all sub-services are executed with precision, care, and attention to detail—whether it's local shifting, corporate moves, or logistics support. For more info or to book, contact us today.",
            ],
          }),
        }),
        h.jsx("div", {
          className: "mt-6 text-right",
          children: h.jsx("button", {
            onClick: i,
            className:
              "px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700",
            children: "Close",
          }),
        }),
      ],
    }),
  });
}
function m5() {
  const [t, i] = A.useState(Cd[0]),
    [s, r] = A.useState(null),
    [o, c] = A.useState(!1),
    d = (m) => {
      (r(m), c(!0));
    };
  return h.jsxs("section", {
    className:
      "min-h-screen flex flex-col md:flex-row bg-white text-gray-900 font-[Poppins]",
    children: [
      h.jsxs("aside", {
        className:
          "w-full md:w-1/4 bg-black text-white p-5 space-y-4 overflow-y-auto",
        children: [
          h.jsx("h2", {
            className: "text-xl font-bold mb-4 border-b border-gray-600 pb-2",
            children: "Our Services",
          }),
          Cd.map((m, p) =>
            h.jsx(
              "div",
              {
                onClick: () => i(m),
                className: `cursor-pointer p-3 rounded-md hover:bg-red-600 transition-all ${t.category === m.category ? "bg-red-700" : "bg-gray-900"}`,
                children: h.jsx("h3", {
                  className: "text-base font-semibold",
                  children: m.category,
                }),
              },
              p,
            ),
          ),
        ],
      }),
      h.jsx("main", {
        className: "w-full md:w-3/4 p-4 sm:p-6 md:p-8 space-y-6 bg-white",
        children: h.jsxs("div", {
          className: "flex flex-col md:flex-row items-start gap-8",
          children: [
            h.jsx("img", {
              src: t.image,
              alt: t.category,
              className:
                "w-full md:w-1/2 rounded-lg shadow-lg border border-gray-200",
            }),
            h.jsxs("div", {
              className: "w-full md:w-1/2",
              children: [
                h.jsx("h2", {
                  className: "text-3xl font-bold text-red-600 mb-4",
                  children: t.category,
                }),
                h.jsx("p", {
                  className: "text-gray-700 text-lg leading-relaxed mb-6",
                  children: t.description,
                }),
                h.jsx("h4", {
                  className: "text-xl font-semibold text-gray-800 mb-3",
                  children: "Sub Services:",
                }),
                h.jsx("ul", {
                  className: "space-y-2",
                  children: t.subServices.map((m, p) =>
                    h.jsx(
                      "li",
                      {
                        children: h.jsx("button", {
                          onClick: () => d(m),
                          className:
                            "text-left w-full text-gray-900 hover:text-red-600 underline underline-offset-4",
                          children: m,
                        }),
                      },
                      p,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
      }),
      o && h.jsx(Py, { title: s, onClose: () => c(!1) }),
    ],
  });
}
function p5() {
  const { slug: t } = Yb(),
    i = Cd.find((o) => o.category.toLowerCase().replace(/\s+/g, "-") === t),
    [s, r] = A.useState(null);
  return i
    ? h.jsxs("section", {
        className:
          "min-h-screen bg-gradient-to-br from-black via-[#1a1a1a] to-gray-900 text-white py-16 font-[Poppins] relative overflow-hidden",
        children: [
          h.jsx("div", {
            className:
              "absolute w-[600px] h-[600px] bg-red-700/10 border border-red-600 rounded-full top-[-150px] left-[-150px] blur-3xl opacity-60 animate-pulse z-0",
          }),
          h.jsxs("div", {
            className:
              "relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-start gap-12",
            children: [
              h.jsx("div", {
                className: "lg:w-1/2 w-full relative",
                children: h.jsx("img", {
                  src: i.image,
                  alt: i.category,
                  className:
                    "w-full h-auto object-cover rounded-lg shadow-2xl border-4 border-red-600",
                }),
              }),
              h.jsxs("div", {
                className: "lg:w-1/2 w-full space-y-8",
                children: [
                  h.jsx("h1", {
                    className: "text-5xl font-bold text-red-500",
                    children: i.category,
                  }),
                  h.jsx("p", {
                    className: "text-gray-200 text-lg leading-relaxed",
                    children: i.description,
                  }),
                  h.jsxs("div", {
                    className: "space-y-2",
                    children: [
                      h.jsx("h2", {
                        className: "text-2xl font-semibold text-white",
                        children: "Our Services",
                      }),
                      h.jsx("ul", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
                        children: i.subServices.map((o, c) =>
                          h.jsx(
                            "li",
                            {
                              children: h.jsx("button", {
                                className:
                                  "w-full text-left px-4 py-3 bg-gray-800 border border-gray-700 hover:bg-red-600 hover:text-white transition-all duration-300 rounded-md shadow",
                                onClick: () => r(o),
                                children: o,
                              }),
                            },
                            c,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          h.jsxs("div", {
            className:
              "relative z-10 max-w-7xl mx-auto px-6 md:px-12 mt-16 grid grid-cols-1 md:grid-cols-2 gap-12",
            children: [
              h.jsxs("div", {
                className: "space-y-3 border-t border-gray-700 pt-6",
                children: [
                  h.jsx("h2", {
                    className: "text-2xl font-semibold text-red-500",
                    children: "Why Choose Gurukirpa?",
                  }),
                  h.jsx("p", {
                    className: "text-gray-300",
                    children: i.whyChoose,
                  }),
                ],
              }),
              h.jsxs("div", {
                className: "space-y-3 border-t border-gray-700 pt-6",
                children: [
                  h.jsx("h2", {
                    className: "text-2xl font-semibold text-white",
                    children: "What Makes Us Superior?",
                  }),
                  h.jsx("p", {
                    className: "text-gray-400",
                    children: i.superiority,
                  }),
                ],
              }),
            ],
          }),
          s && h.jsx(Py, { title: s, onClose: () => r(null) }),
        ],
      })
    : h.jsx("div", {
        className: "p-10 text-center text-xl font-bold text-red-600",
        children: "Service Not Found",
      });
}
const g5 = () =>
  h.jsxs("div", {
    className: "bg-white text-gray-800 py-16 px-6 md:px-20 max-w-7xl mx-auto",
    children: [
      h.jsx("h1", {
        className: "text-4xl font-bold mb-8 text-[#C62828]",
        children: "Privacy Policy — Gurukirpa Relocation",
      }),
      h.jsx("p", {
        className: "text-sm text-gray-500 mb-6",
        children: "Effective Date: August 8, 2025",
      }),
      h.jsxs("p", {
        className: "mb-6",
        children: [
          "At ",
          h.jsx("strong", { children: "Gurukirpa Relocation" }),
          ", we are committed to protecting your privacy and ensuring that your personal information is handled in a secure and responsible manner. This Privacy Policy explains how we collect, use, and safeguard your information.",
        ],
      }),
      h.jsxs("div", {
        className: "mb-10",
        children: [
          h.jsx("h2", {
            className: "text-2xl font-semibold mb-3 text-[#C62828]",
            children: "1. Information We Collect",
          }),
          h.jsxs("ul", {
            className: "list-disc ml-6 space-y-2",
            children: [
              h.jsxs("li", {
                children: [
                  h.jsx("strong", { children: "Contact Details:" }),
                  " Name, phone number, email, and postal address",
                ],
              }),
              h.jsxs("li", {
                children: [
                  h.jsx("strong", { children: "Relocation Information:" }),
                  " Pickup/drop addresses, inventory lists, moving dates",
                ],
              }),
              h.jsxs("li", {
                children: [
                  h.jsx("strong", { children: "Payment Info:" }),
                  " Mode of payment (no storage of card details)",
                ],
              }),
              h.jsxs("li", {
                children: [
                  h.jsx("strong", { children: "Technical Data:" }),
                  " IP address, device, browser, and location data",
                ],
              }),
            ],
          }),
        ],
      }),
      h.jsxs("div", {
        className: "mb-10",
        children: [
          h.jsx("h2", {
            className: "text-2xl font-semibold mb-3 text-[#C62828]",
            children: "2. How We Use Your Information",
          }),
          h.jsxs("ul", {
            className: "list-disc ml-6 space-y-2",
            children: [
              h.jsx("li", {
                children: "To manage and schedule relocation services",
              }),
              h.jsx("li", {
                children: "To provide quotes and generate invoices",
              }),
              h.jsx("li", { children: "To improve our website and services" }),
              h.jsx("li", {
                children: "To address complaints and provide support",
              }),
              h.jsxs("li", {
                children: [
                  "We do ",
                  h.jsx("strong", { children: "not" }),
                  " sell your information to third parties",
                ],
              }),
            ],
          }),
        ],
      }),
      h.jsxs("div", {
        className: "mb-10",
        children: [
          h.jsx("h2", {
            className: "text-2xl font-semibold mb-3 text-[#C62828]",
            children: "3. Data Protection & Security",
          }),
          h.jsx("p", {
            children:
              "We use secure servers, data encryption (HTTPS), and restricted access policies. However, no online transmission is 100% secure, and we cannot guarantee complete safety.",
          }),
        ],
      }),
      h.jsxs("div", {
        className: "mb-10",
        children: [
          h.jsx("h2", {
            className: "text-2xl font-semibold mb-3 text-[#C62828]",
            children: "4. Sharing of Information",
          }),
          h.jsxs("ul", {
            className: "list-disc ml-6 space-y-2",
            children: [
              h.jsx("li", {
                children:
                  "With transport & relocation partners involved in delivering services",
              }),
              h.jsx("li", {
                children: "With government authorities when required by law",
              }),
              h.jsx("li", {
                children:
                  "With IT service providers for hosting, analytics, and communication",
              }),
            ],
          }),
        ],
      }),
      h.jsxs("div", {
        className: "mb-10",
        children: [
          h.jsx("h2", {
            className: "text-2xl font-semibold mb-3 text-[#C62828]",
            children: "5. Cookies & Tracking",
          }),
          h.jsx("p", {
            children:
              "We use cookies to enhance site performance and deliver a better user experience. You can modify cookie settings in your browser preferences.",
          }),
        ],
      }),
      h.jsxs("div", {
        className: "mb-10",
        children: [
          h.jsx("h2", {
            className: "text-2xl font-semibold mb-3 text-[#C62828]",
            children: "6. Children’s Privacy",
          }),
          h.jsx("p", {
            children:
              "Our services are not intended for users under 13. We do not knowingly collect personal data from minors.",
          }),
        ],
      }),
      h.jsxs("div", {
        className: "mb-10",
        children: [
          h.jsx("h2", {
            className: "text-2xl font-semibold mb-3 text-[#C62828]",
            children: "7. Your Rights",
          }),
          h.jsx("p", { children: "You may:" }),
          h.jsxs("ul", {
            className: "list-disc ml-6 space-y-2",
            children: [
              h.jsx("li", { children: "Access the data we hold about you" }),
              h.jsx("li", { children: "Request correction or deletion" }),
              h.jsx("li", { children: "Withdraw consent for data processing" }),
            ],
          }),
          h.jsxs("p", {
            className: "mt-2",
            children: [
              "To request your data, contact us at: ",
              h.jsx("strong", { children: "info@gurukirparelocation.in" }),
            ],
          }),
        ],
      }),
      h.jsxs("div", {
        className: "mb-10",
        children: [
          h.jsx("h2", {
            className: "text-2xl font-semibold mb-3 text-[#C62828]",
            children: "8. Data Retention",
          }),
          h.jsxs("p", {
            children: [
              "We keep your data for up to ",
              h.jsx("strong", { children: "3 years" }),
              " unless extended by law or for tax/legal compliance.",
            ],
          }),
        ],
      }),
      h.jsxs("div", {
        className: "mb-10",
        children: [
          h.jsx("h2", {
            className: "text-2xl font-semibold mb-3 text-[#C62828]",
            children: "9. Contact Us",
          }),
          h.jsx("p", {
            className: "mb-2",
            children: "For any queries related to your privacy:",
          }),
          h.jsxs("p", {
            children: [
              "📍 ",
              h.jsx("strong", { children: "Gurukirpa Relocation" }),
            ],
          }),
          h.jsx("p", {
            children: "Plot No. XX, Sector X, Gurugram, Haryana – India",
          }),
          h.jsxs("p", {
            children: [
              "📧 ",
              h.jsx("strong", { children: "Email:" }),
              " info@gurukirparelocation.in",
            ],
          }),
          h.jsxs("p", {
            children: [
              "📞 ",
              h.jsx("strong", { children: "Phone:" }),
              " +91 98765 43210",
            ],
          }),
        ],
      }),
      h.jsxs("div", {
        className: "mb-4",
        children: [
          h.jsx("h2", {
            className: "text-2xl font-semibold mb-3 text-[#C62828]",
            children: "10. Policy Updates",
          }),
          h.jsx("p", {
            children:
              "This Privacy Policy may be updated periodically. All changes will be posted on this page with a revised effective date.",
          }),
        ],
      }),
      h.jsxs("div", {
        className: "text-center mt-12 text-lg font-medium text-gray-700",
        children: [
          "Your trust is our priority. Thank you for choosing ",
          h.jsx("span", {
            className: "text-[#C62828] font-bold",
            children: "Gurukirpa Relocation",
          }),
          ".",
        ],
      }),
    ],
  });
function v5() {
  return h.jsxs("div", {
    className:
      "bg-[#f9f9f9] text-[#1C1C1C] py-16 px-6 md:px-20 max-w-7xl mx-auto",
    children: [
      h.jsx("h1", {
        className: "text-4xl font-bold text-[#C62828] mb-8",
        children: "Disclaimer",
      }),
      h.jsxs("p", {
        className: "mb-6",
        children: [
          "The information provided by ",
          h.jsx("strong", {
            children: "Gurukirpa Relocation Packers & Movers",
          }),
          " (“we,” “our,” or “us”) on this website (",
          h.jsx("a", {
            href: "https://gurukirparelocation.in",
            className: "text-blue-600 underline",
            target: "_blank",
            rel: "noopener noreferrer",
            children: "https://gurukirparelocation.in",
          }),
          ") is for general informational purposes only. All information on the site is provided in good faith, however we make no representation or warranty of any kind — express or implied — regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.",
        ],
      }),
      h.jsx("h2", {
        className: "text-2xl font-semibold text-[#C62828] mb-4",
        children: "Professional Advice Disclaimer",
      }),
      h.jsx("p", {
        className: "mb-6",
        children:
          "The content on this website is not intended to be a substitute for professional moving, logistics, legal, or financial advice. Always seek the advice of qualified professionals with any questions you may have regarding relocation or legal obligations.",
      }),
      h.jsx("h2", {
        className: "text-2xl font-semibold text-[#C62828] mb-4",
        children: "Limitation of Liability",
      }),
      h.jsx("p", {
        className: "mb-6",
        children:
          "Under no circumstance shall we have any liability to you for any loss or damage of any kind incurred as a result of using this site or relying on any information provided. Your use of the site and your reliance on any information is solely at your own risk.",
      }),
      h.jsx("h2", {
        className: "text-2xl font-semibold text-[#C62828] mb-4",
        children: "External Links Disclaimer",
      }),
      h.jsx("p", {
        className: "mb-6",
        children:
          "This website may contain links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, or completeness by us.",
      }),
      h.jsx("h2", {
        className: "text-2xl font-semibold text-[#C62828] mb-4",
        children: "Changes and Updates",
      }),
      h.jsx("p", {
        className: "mb-6",
        children:
          "We reserve the right to modify or replace this disclaimer at any time. It is your responsibility to periodically review this page for changes. Your continued use of the site after updates constitutes acceptance of those changes.",
      }),
      h.jsx("h2", {
        className: "text-2xl font-semibold text-[#C62828] mb-4",
        children: "Contact Us",
      }),
      h.jsxs("p", {
        children: [
          "If you have any questions regarding this Disclaimer, you can contact us at: ",
          h.jsx("br", {}),
          h.jsx("span", { className: "font-medium", children: "Email:" }),
          " ",
          h.jsx("a", {
            href: "mailto:helpgurukriparelocation@gmail.com",
            className: "text-blue-600 underline",
            children: "helpgurukriparelocation@gmail.com",
          }),
          " ",
          h.jsx("br", {}),
          h.jsx("span", { className: "font-medium", children: "Phone:" }),
          " +91 98765 43210",
        ],
      }),
    ],
  });
}
const y5 = "https://www.gkpackers.in/assets/udyam-v2i4Di0B.pdf",
  x5 = "https://www.gkpackers.in/assets/gst-BuDNgdaS.pdf",
  b5 = [
    { title: "Udyam Registration Certificate", file: y5 },
    { title: "Gst Registration Certificate", file: x5 },
  ];
function w5() {
  return h.jsxs("div", {
    className: "bg-white text-[#1C1C1C]",
    children: [
      h.jsxs("div", {
        className:
          "w-full bg-[#B21B27] text-white text-center px-6 py-20 relative overflow-hidden",
        children: [
          h.jsx("h1", {
            className: "text-5xl md:text-6xl font-[Great_Vibes] mb-4",
            children: "Our Official Certifications",
          }),
          h.jsx("p", {
            className: "text-lg md:text-xl max-w-3xl mx-auto text-white/90",
            children:
              "We’re recognized for our trust, service quality, and compliance. Explore our official certifications below.",
          }),
          h.jsx("div", {
            className:
              "absolute w-64 h-64 bg-white opacity-20 rounded-full bottom-[-80px] right-[-80px] z-0",
          }),
        ],
      }),
      h.jsxs("section", {
        className: "py-16 px-4 md:px-12 bg-[#F9F9F9]",
        children: [
          h.jsx("h2", {
            className:
              "text-3xl md:text-4xl font-[popins] font-semibold text-center text-[#C62828] mb-8",
            children: "Recognized & Verified",
          }),
          h.jsx("p", {
            className: "text-center max-w-2xl mx-auto text-gray-600 mb-12",
            children:
              "These certifications reflect our unwavering commitment to quality, customer trust, and professional relocation services.",
          }),
          h.jsx("div", {
            className:
              "grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto",
            children: b5.map((t, i) =>
              h.jsxs(
                "div",
                {
                  className:
                    "bg-white shadow-md rounded-lg p-6 text-center border hover:shadow-xl transition-all duration-300",
                  children: [
                    h.jsx("h3", {
                      className: "font-semibold text-xl text-[#1C1C1C] mb-4",
                      children: t.title,
                    }),
                    h.jsxs("div", {
                      className: "flex justify-center items-center gap-4 mt-2",
                      children: [
                        h.jsxs("a", {
                          href: t.file,
                          target: "_blank",
                          rel: "noreferrer",
                          className:
                            "flex items-center gap-2 px-4 py-2 bg-[#C62828] text-white rounded hover:bg-[#a31d1d] transition-all",
                          children: [h.jsx(ly, {}), " View"],
                        }),
                        h.jsxs("a", {
                          href: t.file,
                          download: !0,
                          className:
                            "flex items-center gap-2 px-4 py-2 border border-[#C62828] text-[#C62828] rounded hover:bg-[#C62828] hover:text-white transition-all",
                          children: [h.jsx(V6, {}), " Download"],
                        }),
                      ],
                    }),
                  ],
                },
                i,
              ),
            ),
          }),
          h.jsx("p", {
            className: "mt-16 text-center text-gray-700 text-lg font-medium",
            children:
              "We don’t just promise — we’re certified to deliver excellence.",
          }),
        ],
      }),
    ],
  });
}
const S5 = () => {
    const { pathname: t } = li();
    return (
      A.useEffect(() => {
        window.scrollTo(0, 0);
      }, [t]),
      null
    );
  },
  T5 = () =>
    h.jsxs("div", {
      className: "fixed bottom-5 right-5 flex flex-col gap-3 z-50",
      children: [
        h.jsx("a", {
          href: "tel:+917440223233",
          "aria-label": "Call +91 7440223233",
          className:
            "w-12 h-12 flex items-center justify-center rounded-full bg-[#E53935] text-white shadow-lg hover:bg-[#D32F2F] transition duration-300",
          children: h.jsx(Sd, { size: 20 }),
        }),
        h.jsx("a", {
          href: "https://wa.me/+917440223233",
          target: "_blank",
          rel: "noopener noreferrer",
          className:
            "w-12 h-12 flex items-center justify-center rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition duration-300",
          children: h.jsx(O6, { size: 24 }),
        }),
      ],
    }),
  M5 = "https://www.gkpackers.in/assets/flag-CXZsfivo.avif",
  E5 = [
    "Khargone",
    "Khandwa",
    "Harda",
    "Ujjain",
    "Burhanpur",
    "Barwani",
    "Nepanagar",
    "Sanawad",
    "Jhabua",
    "Neemuch",
    "Mandsaur",
    "Ratlam",
    "Nagda",
    "Manawar",
    "Kukshi",
    "Alirajpur",
    "Dewas",
    "Sehore",
    "Ashta",
    "Shajapur",
    "Bhopal",
    "Gwalior",
    "Guna",
    "Shivpuri",
    "Ashok Nagar",
    "Sagar",
    "Tikamgarh",
    "Chatarpur",
    "Jabalpur",
    "Pipariya",
    "Gadarwara",
    "Narmadapurm",
    "Itarsi",
    "Rewa",
    "Satna",
    "Katni",
    "Singrauli",
    "Rajgarh",
    "Biaora",
    "Petlawad",
    "Kareli",
    "Chindwara",
    "Vidisha",
    "Betul",
    "Agar Malwa",
    "Datia",
    "Maihar",
    "Sidhi",
    "Dhar",
    "Pithampur",
    "Mhow",
  ],
  A5 = {
    Ujjain: [
      "Packers And Movers Ujjain",
      "Local Relocation Services",
      "Car & Bike Transportation",
      "Packing & Unpacking Services",
    ],
    Bhopal: [
      "Packers And Movers Bhopal",
      "Household Shifting",
      "Office Relocation",
      "Loading & Unloading",
    ],
  };
function j5() {
  const [t, i] = A.useState(null);
  return h.jsxs(h.Fragment, {
    children: [
      h.jsxs("section", {
        className: "w-full bg-[#F7F7F7] text-black font-[Poppins]",
        children: [
          h.jsxs("div", {
            className:
              "relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FAFAFA] via-[#F5F5F5] to-[#EFEFEF]",
            children: [
              h.jsx("div", {
                className:
                  "absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full border border-[#C62828]/20 blur-[1px]",
              }),
              h.jsx("div", {
                className:
                  "absolute -bottom-44 -right-44 w-[560px] h-[560px] rounded-full border border-[#1B2A41]/20 blur-[1px]",
              }),
              h.jsxs("div", {
                className: "absolute inset-0 opacity-40",
                children: [
                  h.jsx("div", {
                    className:
                      "absolute top-1/3 left-1/4 w-2 h-2 bg-[#C62828] rounded-full animate-pulse",
                  }),
                  h.jsx("div", {
                    className:
                      "absolute top-2/3 right-1/3 w-2 h-2 bg-[#1B2A41] rounded-full animate-pulse",
                  }),
                ],
              }),
              h.jsxs("div", {
                className: "relative z-10 max-w-6xl mx-auto px-6 text-center",
                children: [
                  h.jsx(oe.span, {
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.5 },
                    className: `inline-block mb-2 px-6 py-2 text-sm tracking-widest uppercase font-semibold rounded-full 
            bg-[#C62828]/10 text-[#C62828]`,
                    children: "Our Nationwide Presence",
                  }),
                  h.jsx(oe.h1, {
                    initial: { opacity: 0, y: 40 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.7 },
                    className:
                      "text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-[#1C1C1C]",
                    children: "Service Areas",
                  }),
                  h.jsxs(oe.p, {
                    initial: { opacity: 0, y: 30 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.2, duration: 0.6 },
                    className:
                      "mt-3 max-w-3xl mx-auto text-gray-600 text-lg md:text-xl leading-relaxed",
                    children: [
                      "Delivering trusted ",
                      h.jsx("span", {
                        className: "font-semibold text-[#1B2A41]",
                        children: "packers & movers services",
                      }),
                      "across ",
                      h.jsx("span", {
                        className: "font-semibold text-[#C62828]",
                        children: "Madhya Pradesh",
                      }),
                      " with safety, care and professional excellence.",
                    ],
                  }),
                  h.jsx(oe.div, {
                    initial: { scaleX: 0 },
                    animate: { scaleX: 1 },
                    transition: { delay: 0.4, duration: 0.6 },
                    className:
                      "mx-auto mt-10 h-[3px] w-24 bg-gradient-to-r from-[#C62828] to-[#1B2A41] rounded-full",
                  }),
                ],
              }),
            ],
          }),
          h.jsx("div", {
            className: "max-w-7xl mx-auto px-6 py-12",
            children: h.jsx("div", {
              className:
                "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6",
              children: E5.map((s, r) =>
                h.jsx(
                  oe.div,
                  {
                    whileHover: { y: -6 },
                    transition: { type: "spring", stiffness: 200 },
                    children: h.jsxs("div", {
                      onClick: () => i(s),
                      className:
                        "group relative cursor-pointer bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden",
                      children: [
                        h.jsx("div", {
                          className: "absolute top-3 right-3",
                          children: h.jsx("img", {
                            src: M5,
                            alt: "India Flag",
                            className: "w-7 h-5 object-cover rounded-sm",
                          }),
                        }),
                        h.jsxs("div", {
                          className: "p-6 text-center",
                          children: [
                            h.jsx("h3", {
                              className:
                                "text-base font-semibold text-[#1C1C1C] group-hover:text-[#C62828] transition",
                              children: s,
                            }),
                            h.jsx("p", {
                              className: "mt-2 text-xs text-gray-500",
                              children: "Packers & Movers Services",
                            }),
                          ],
                        }),
                        h.jsx("div", {
                          className:
                            "h-1 w-full bg-gradient-to-r from-[#C62828] to-[#1B2A41] scale-x-0 group-hover:scale-x-100 transition-transform origin-left",
                        }),
                      ],
                    }),
                  },
                  r,
                ),
              ),
            }),
          }),
          h.jsx(Rn, {
            children:
              t &&
              h.jsx(oe.div, {
                className:
                  "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                children: h.jsxs(oe.div, {
                  className:
                    "bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative",
                  initial: { scale: 0.8 },
                  animate: { scale: 1 },
                  exit: { scale: 0.8 },
                  transition: { duration: 0.3 },
                  children: [
                    h.jsx("button", {
                      onClick: () => i(null),
                      className:
                        "absolute top-4 right-4 text-gray-500 hover:text-gray-700 font-bold text-lg",
                      children: "×",
                    }),
                    h.jsx("h2", {
                      className: "text-2xl font-bold text-[#C62828] mb-4",
                      children: t,
                    }),
                    h.jsxs("p", {
                      className: "text-gray-700 mb-4",
                      children: [
                        "We provide the following services in ",
                        h.jsx("span", {
                          className: "font-semibold",
                          children: t,
                        }),
                        ":",
                      ],
                    }),
                    h.jsx("ul", {
                      className: "list-disc list-inside mb-6 text-gray-700",
                      children: (
                        A5[t] || [
                          "Packers & Movers",
                          " Movers & Packers",
                          "Household Relocation",
                          "Office Shifting",
                          "Bank Shifting",
                          "Car & Bike Transport",
                          "Loading & Unloading",
                          "Packing & Unpacking",
                        ]
                      ).map((s, r) => h.jsx("li", { children: s }, r)),
                    }),
                    h.jsx(Ie, {
                      to: "/contact",
                      className:
                        "block text-center bg-[#C62828] hover:bg-red-700 text-white font-semibold py-3 rounded-full transition",
                      children: "Contact Us",
                    }),
                  ],
                }),
              }),
          }),
        ],
      }),
      h.jsx(xf, {}),
    ],
  });
}
const C5 = ({ isOpen: t, onClose: i }) => {
  const {
    submitting: s,
    status: r,
    setStatus: o,
    handleSubmit: c,
  } = uF({
    subject: "New Gurukirpa Relocation Quote",
    sourcePage: "Relocation Quote Popup",
  });
  return t
    ? h.jsx("div", {
        className:
          "fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[9999] px-3 sm:px-4",
        children: h.jsxs(oe.div, {
          initial: { opacity: 0, scale: 0.85 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.35, ease: "easeOut" },
          className: `relative w-full max-w-md sm:max-w-lg md:max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#C62828]/20 
                   p-4 sm:p-6 md:p-8
                   max-h-[90vh] sm:max-h-[85vh] md:max-h-[80vh] overflow-y-auto`,
          children: [
            h.jsx("button", {
              type: "button",
              onClick: () => {
                (o(null), i());
              },
              className:
                "absolute top-3 right-3 sm:top-4 sm:right-4 text-gray-700 hover:text-[#C62828] transition",
              children: h.jsx(oy, { size: 20 }),
            }),
            h.jsxs("h2", {
              className:
                "text-2xl sm:text-3xl font-light text-center text-[#1C1C1C]",
              children: [
                "Get Your ",
                h.jsx("span", {
                  className: "text-[#C62828]",
                  children: "Relocation Quote",
                }),
              ],
            }),
            h.jsx("p", {
              className:
                "text-center text-gray-600 mt-1 mb-6 text-xs sm:text-sm",
              children:
                "Gurukirpa Packers & Movers – Professional & Trusted Services",
            }),
            h.jsxs("form", {
              action: `https://formsubmit.co/${sF}`,
              method: "POST",
              onSubmit: c,
              className: "grid grid-cols-2 gap-3 w-full",
                children: [
                  h.jsx("input", {
                    type: "hidden",
                    name: "_subject",
                    value: "New Gurukirpa Relocation Quote",
                  }),
                  h.jsx("input", {
                    type: "hidden",
                    name: "_captcha",
                    value: "false",
                  }),
                  h.jsx("input", {
                    type: "hidden",
                    name: "_template",
                    value: "table",
                  }),
                  h.jsx("input", {
                    type: "hidden",
                    name: "_next",
                    value:
                      typeof window < "u"
                        ? window.location.origin
                        : "https://gkpackers.in",
                  }),
                  h.jsx("input", {
                    name: "name",
                    required: !0,
                    placeholder: "Full Name",
                    className:
                      "border border-gray-300 rounded-lg p-3 text-sm w-full focus:border-[#C62828] focus:ring-1 focus:ring-[#C62828]/30 transition",
                  }),
                  h.jsx("input", {
                    name: "mobile",
                    type: "tel",
                    required: !0,
                    pattern: "[+]?[0-9\\s-]{10,15}",
                    title: "Enter a valid 10-digit mobile number",
                    placeholder: "Mobile Number",
                    className:
                      "border border-gray-300 rounded-lg p-3 text-sm w-full focus:border-[#C62828] focus:ring-1 focus:ring-[#C62828]/30 transition",
                  }),
                  h.jsx("input", {
                    name: "email",
                    type: "email",
                    required: !0,
                    placeholder: "Email Address",
                    className:
                      "border border-gray-300 rounded-lg p-3 text-sm w-full focus:border-[#C62828] focus:ring-1 focus:ring-[#C62828]/30 transition",
                  }),
                  h.jsx("input", {
                    name: "altEmail",
                    type: "email",
                    placeholder: "Alternate Email",
                    className:
                      "border border-gray-300 rounded-lg p-3 text-sm w-full focus:border-[#C62828] focus:ring-1 focus:ring-[#C62828]/30 transition",
                  }),
                  h.jsx("input", {
                    name: "pickupAddress",
                    required: !0,
                    placeholder: "Pickup Address",
                    className:
                      "border border-gray-300 rounded-lg p-3 text-sm w-full focus:border-[#C62828] focus:ring-1 focus:ring-[#C62828]/30 transition",
                  }),
                  h.jsx("input", {
                    name: "fromLocation",
                    required: !0,
                    placeholder: "From Location",
                    className:
                      "border border-gray-300 rounded-lg p-3 text-sm w-full focus:border-[#C62828] focus:ring-1 focus:ring-[#C62828]/30 transition",
                  }),
                  h.jsx("input", {
                    name: "toLocation",
                    required: !0,
                    placeholder: "To Location",
                    className:
                      "border border-gray-300 rounded-lg p-3 text-sm w-full focus:border-[#C62828] focus:ring-1 focus:ring-[#C62828]/30 transition",
                  }),
                  h.jsx("div", {}),
                  h.jsxs("select", {
                    name: "service",
                    required: !0,
                    className:
                      "border border-gray-300 rounded-lg p-3 text-sm w-full col-span-2 bg-white focus:border-[#C62828] focus:ring-1 focus:ring-[#C62828]/30 transition",
                    children: [
                      h.jsx("option", {
                        value: "",
                        children: "Select Service",
                      }),
                      h.jsx("option", {
                        value: "Household Shifting",
                        children: "Household Shifting",
                      }),
                      h.jsx("option", {
                        value: "Office Shifting",
                        children: "Office Shifting",
                      }),
                      h.jsx("option", {
                        value: "Bank Shifting",
                        children: "Bank Shifting",
                      }),
                      h.jsx("option", {
                        value: "Car & Bike Transport",
                        children: "Car & Bike Transport",
                      }),
                      h.jsx("option", {
                        value: "Loading & Unloading",
                        children: "Loading & Unloading",
                      }),
                      h.jsx("option", {
                        value: "Packing & Unpacking",
                        children: "Packing & Unpacking",
                      }),
                      h.jsx("option", {
                        value: "Other Relocation Service",
                        children: "Other Relocation Service",
                      }),
                    ],
                  }),
                  r &&
                    h.jsx("div", {
                      role: "status",
                      className: `col-span-2 ${r.type === "success" ? "form-status-success" : "form-status-error"}`,
                      children: r.text,
                    }),
                  h.jsx("button", {
                    type: "submit",
                    disabled: s,
                    className: `col-span-2 bg-[#C62828] text-white py-3 rounded-lg text-sm font-medium hover:bg-[#a11b1b] transition shadow-md w-full ${s ? "form-submit-disabled" : ""}`,
                    children: s ? "Submitting..." : "Submit Quote",
                  }),
                ],
              }),
            ],
          }),
        })
      : null;
};
const N5 = () => {
    const [t, i] = A.useState(!1);
    return (
      A.useEffect(() => {
        const s = setTimeout(() => {
          i(!0);
        }, 5e3);
        return () => clearTimeout(s);
      }, []),
      h.jsxs(N4, {
        children: [
          h.jsx(S5, {}),
          h.jsx(C5, { isOpen: t, onClose: () => i(!1) }),
          h.jsx(KT, {}),
          h.jsxs(s4, {
            children: [
              h.jsx(_t, {
                path: "/",
                element: h.jsx(XT, { openPopup: () => i(!0) }),
              }),
              h.jsx(_t, { path: "/about", element: h.jsx(XE, {}) }),
              h.jsx(_t, { path: "/gallery", element: h.jsx(l5, {}) }),
              h.jsx(_t, { path: "/contact", element: h.jsx(QE, {}) }),
              h.jsx(_t, { path: "/services", element: h.jsx(m5, {}) }),
              h.jsx(_t, { path: "/services/:slug", element: h.jsx(p5, {}) }),
              h.jsx(_t, { path: "/service-area", element: h.jsx(j5, {}) }),
              h.jsx(_t, { path: "/certificates", element: h.jsx(w5, {}) }),
              h.jsx(_t, { path: "/privacy-policy", element: h.jsx(g5, {}) }),
              h.jsx(_t, { path: "/disclaimer", element: h.jsx(v5, {}) }),
              h.jsx(_t, { path: "*", element: h.jsx(rM, {}) }),
            ],
          }),
          h.jsx(T5, {}),
          h.jsx(sM, {}),
        ],
      })
    );
  };
fb.createRoot(document.getElementById("root")).render(
  h.jsx(A.StrictMode, { children: h.jsx(N5, {}) }),
);
