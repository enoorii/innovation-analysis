/**
 * Bundled from data/processed/fixed_dlm_results.json (generated 2026-12-18).
 * First-differenced DLM: Δexports ~ ΔR&D lags 0–2 + ΔGDP pc + break dummies,
 * Newey–West HAC (L=1 primary, L=2 sensitivity), small-sample t inference.
 */
import type { Country } from "./series";

export type SourcePolicy = "real_only" | "all_available";
export type DlmSpec = "baseline" | "dynamic_ar1";
export type WarnKey = "nonstationary_diff" | "autocorrelation" | "small_sample";

export interface DlmCoef {
  feature: string;
  coef: number;
  se_ols: number;
  p_ols: number;
  se_hac1: number;
  p_hac1: number;
  se_hac2: number;
  p_hac2: number;
  ci95_hac1: [number, number];
}
export interface AdfRow {
  n_obs: number;
  statistic: number;
  p_value: number;
  stationary_5pct: boolean;
}
export interface FixedDlmModel {
  country: Country;
  source_policy: SourcePolicy;
  specification: DlmSpec;
  n_obs: number;
  n_parameters: number;
  df_resid: number;
  year_start: number;
  year_end: number;
  rd_lag_terms: string[];
  break_terms: string[];
  fit: { r_squared: number; adj_r_squared: number; aic: number; bic: number };
  coefficients: DlmCoef[];
  vif: { feature: string; VIF: number }[];
  joint_rd_test: {
    statistic: number;
    p_value: number;
    df_num: number;
    df_denom: number;
  };
  residual_diagnostics: {
    durbin_watson: number;
    ljung_box: {
      1: { statistic: number; p_value: number };
      2: { statistic: number; p_value: number };
    };
  };
  adf: {
    levels: Record<"exports" | "rd" | "gdp_per_capita", AdfRow>;
    first_differences: Record<"exports" | "rd" | "gdp_per_capita", AdfRow>;
  };
  warnings: WarnKey[];
}

const c = (
  feature: string,
  coef: number,
  se_ols: number,
  p_ols: number,
  se_hac1: number,
  p_hac1: number,
  se_hac2: number,
  p_hac2: number,
  ci95_hac1: [number, number],
): DlmCoef => ({
  feature,
  coef,
  se_ols,
  p_ols,
  se_hac1,
  p_hac1,
  se_hac2,
  p_hac2,
  ci95_hac1,
});

const a = (n_obs: number, statistic: number, p_value: number): AdfRow => ({
  n_obs,
  statistic,
  p_value,
  stationary_5pct: p_value < 0.05,
});

const v = (feature: string, VIF: number) => ({ feature, VIF });

const RD_TERMS = ["d_rd_lag0", "d_rd_lag1", "d_rd_lag2"];
const IT_BREAKS = [
  "break_gfc_2008_2009",
  "break_covid_2020_2021",
  "break_italy_surge_2022_2024",
];
const FI_BREAKS = [
  "break_gfc_2008_2009",
  "break_covid_2020_2021",
  "break_nokia_2009_2014",
];

const IT_ADF_REAL = {
  levels: {
    exports: a(18, 2.4739, 0.999),
    rd: a(20, -1.6478, 0.4582),
    gdp_per_capita: a(22, 1.1511, 0.9956),
  },
  first_differences: {
    exports: a(17, -2.2641, 0.1838),
    rd: a(19, -3.3274, 0.0137),
    gdp_per_capita: a(21, -3.4242, 0.0102),
  },
};
const IT_ADF_ALL = {
  levels: {
    exports: a(22, 1.2545, 0.9963),
    rd: a(22, -1.7188, 0.4215),
    gdp_per_capita: a(22, 1.1511, 0.9956),
  },
  first_differences: {
    exports: a(21, -3.2525, 0.0171),
    rd: a(21, -3.5235, 0.0074),
    gdp_per_capita: a(21, -3.4242, 0.0102),
  },
};
const FI_ADF_REAL = {
  levels: {
    exports: a(19, -18.245, 0.0),
    rd: a(21, -1.9316, 0.3174),
    gdp_per_capita: a(22, 0.7984, 0.9916),
  },
  first_differences: {
    exports: a(18, -4.0347, 0.0012),
    rd: a(19, -1.8235, 0.3689),
    gdp_per_capita: a(21, -3.3613, 0.0124),
  },
};
const FI_ADF_ALL = {
  levels: {
    exports: a(22, -1.3454, 0.6082),
    rd: a(22, -1.9318, 0.3173),
    gdp_per_capita: a(22, 0.7984, 0.9916),
  },
  first_differences: {
    exports: a(21, -3.9685, 0.0016),
    rd: a(21, -2.0229, 0.2766),
    gdp_per_capita: a(21, -3.3613, 0.0124),
  },
};

const IT_REAL_BASE: FixedDlmModel = {
  country: "Italy",
  source_policy: "real_only",
  specification: "baseline",
  n_obs: 16,
  n_parameters: 8,
  df_resid: 8,
  year_start: 2008,
  year_end: 2023,
  rd_lag_terms: RD_TERMS,
  break_terms: IT_BREAKS,
  fit: { r_squared: 0.7126, adj_r_squared: 0.4612, aic: 80.27, bic: 86.45 },
  coefficients: [
    c(
      "const",
      0.048,
      2.2121,
      0.9832,
      2.2819,
      0.9837,
      2.0459,
      0.9819,
      [-5.2141, 5.31],
    ),
    c(
      "d_rd_lag0",
      -28.613,
      30.9958,
      0.3829,
      38.1251,
      0.4744,
      38.57,
      0.4794,
      [-116.5296, 59.3036],
    ),
    c(
      "d_rd_lag1",
      33.6131,
      32.6735,
      0.3337,
      27.8525,
      0.262,
      24.6689,
      0.2101,
      [-30.6149, 97.8411],
    ),
    c(
      "d_rd_lag2",
      11.6145,
      24.6194,
      0.6497,
      12.5605,
      0.3822,
      12.7118,
      0.3876,
      [-17.3501, 40.5792],
    ),
    c(
      "d_gdp_pc_1k",
      0.1401,
      0.5268,
      0.797,
      0.6036,
      0.8223,
      0.5981,
      0.8207,
      [-1.2517, 1.5319],
    ),
    c(
      "break_gfc_2008_2009",
      -1.6589,
      2.1822,
      0.4689,
      1.8125,
      0.3868,
      1.5388,
      0.3124,
      [-5.8386, 2.5207],
    ),
    c(
      "break_covid_2020_2021",
      -0.6302,
      2.3422,
      0.7947,
      2.5174,
      0.8086,
      2.6051,
      0.8149,
      [-6.4353, 5.175],
    ),
    c(
      "break_italy_surge_2022_2024",
      8.9231,
      4.411,
      0.0777,
      2.7107,
      0.011,
      2.4733,
      0.0069,
      [2.6721, 15.174],
    ),
  ],
  vif: [
    v("d_rd_lag0", 3.5403),
    v("d_rd_lag1", 4.0633),
    v("d_rd_lag2", 1.9365),
    v("d_gdp_pc_1k", 3.6324),
    v("break_gfc_2008_2009", 1.2816),
    v("break_covid_2020_2021", 1.4765),
    v("break_italy_surge_2022_2024", 5.2367),
  ],
  joint_rd_test: { statistic: 0.6755, p_value: 0.591, df_num: 3, df_denom: 8 },
  residual_diagnostics: {
    durbin_watson: 2.6463,
    ljung_box: {
      1: { statistic: 2.5553, p_value: 0.1099 },
      2: { statistic: 2.713, p_value: 0.2576 },
    },
  },
  adf: IT_ADF_REAL,
  warnings: ["nonstationary_diff", "small_sample"],
};

const IT_REAL_AR1: FixedDlmModel = {
  country: "Italy",
  source_policy: "real_only",
  specification: "dynamic_ar1",
  n_obs: 15,
  n_parameters: 9,
  df_resid: 6,
  year_start: 2009,
  year_end: 2023,
  rd_lag_terms: RD_TERMS,
  break_terms: IT_BREAKS,
  fit: { r_squared: 0.7841, adj_r_squared: 0.4962, aic: 74.93, bic: 81.31 },
  coefficients: [
    c(
      "const",
      1.281,
      2.525,
      0.63,
      2.0689,
      0.5586,
      2.016,
      0.5486,
      [-3.7814, 6.3434],
    ),
    c(
      "d_export_lag1",
      -0.2592,
      0.3233,
      0.4532,
      0.1667,
      0.171,
      0.1381,
      0.1095,
      [-0.6672, 0.1487],
    ),
    c(
      "d_rd_lag0",
      -35.318,
      31.7267,
      0.3082,
      38.7799,
      0.3975,
      39.7601,
      0.4086,
      [-130.2091, 59.5731],
    ),
    c(
      "d_rd_lag1",
      12.6294,
      38.8263,
      0.756,
      23.5069,
      0.6104,
      23.3108,
      0.6075,
      [-44.8898, 70.1487],
    ),
    c(
      "d_rd_lag2",
      6.309,
      25.8506,
      0.8153,
      16.0104,
      0.7072,
      16.9996,
      0.7233,
      [-32.8671, 45.4851],
    ),
    c(
      "d_gdp_pc_1k",
      -0.1164,
      0.5635,
      0.8431,
      0.5124,
      0.8278,
      0.515,
      0.8287,
      [-1.3703, 1.1375],
    ),
    c(
      "break_gfc_2008_2009",
      -3.4358,
      2.961,
      0.29,
      1.1568,
      0.025,
      1.0265,
      0.0155,
      [-6.2665, -0.6052],
    ),
    c(
      "break_covid_2020_2021",
      -0.4766,
      2.3508,
      0.846,
      2.6231,
      0.8618,
      2.666,
      0.864,
      [-6.8952, 5.942],
    ),
    c(
      "break_italy_surge_2022_2024",
      9.0113,
      4.4155,
      0.0873,
      2.8479,
      0.0195,
      2.6594,
      0.0147,
      [2.0427, 15.9798],
    ),
  ],
  vif: [
    v("d_export_lag1", 2.3924),
    v("d_rd_lag0", 3.6638),
    v("d_rd_lag1", 5.5437),
    v("d_rd_lag2", 2.1055),
    v("d_gdp_pc_1k", 4.1435),
    v("break_gfc_2008_2009", 1.2562),
    v("break_covid_2020_2021", 1.4705),
    v("break_italy_surge_2022_2024", 5.1878),
  ],
  joint_rd_test: { statistic: 0.3726, p_value: 0.7761, df_num: 3, df_denom: 6 },
  residual_diagnostics: {
    durbin_watson: 2.5321,
    ljung_box: {
      1: { statistic: 1.3751, p_value: 0.2409 },
      2: { statistic: 1.432, p_value: 0.4887 },
    },
  },
  adf: IT_ADF_REAL,
  warnings: ["nonstationary_diff", "small_sample"],
};

const IT_ALL_BASE: FixedDlmModel = {
  country: "Italy",
  source_policy: "all_available",
  specification: "baseline",
  n_obs: 19,
  n_parameters: 8,
  df_resid: 11,
  year_start: 2007,
  year_end: 2025,
  rd_lag_terms: RD_TERMS,
  break_terms: IT_BREAKS,
  fit: { r_squared: 0.7591, adj_r_squared: 0.6058, aic: 89.74, bic: 97.3 },
  coefficients: [
    c(
      "const",
      -0.0369,
      1.6839,
      0.9829,
      1.7401,
      0.9835,
      1.5806,
      0.9818,
      [-3.8668, 3.7931],
    ),
    c(
      "d_rd_lag0",
      -24.1019,
      24.9085,
      0.354,
      30.9188,
      0.4521,
      31.5101,
      0.4604,
      [-92.1537, 43.9499],
    ),
    c(
      "d_rd_lag1",
      32.5012,
      22.7341,
      0.1806,
      19.0022,
      0.1152,
      17.9657,
      0.0978,
      [-9.3222, 74.3247],
    ),
    c(
      "d_rd_lag2",
      9.9201,
      20.4734,
      0.6375,
      12.497,
      0.4441,
      12.6701,
      0.4502,
      [-17.5857, 37.4258],
    ),
    c(
      "d_gdp_pc_1k",
      0.2405,
      0.4198,
      0.5782,
      0.4788,
      0.6254,
      0.474,
      0.622,
      [-0.8133, 1.2942],
    ),
    c(
      "break_gfc_2008_2009",
      -1.6799,
      1.8518,
      0.3837,
      1.547,
      0.3007,
      1.3644,
      0.2439,
      [-5.0849, 1.725],
    ),
    c(
      "break_covid_2020_2021",
      -0.481,
      1.9942,
      0.8138,
      2.1529,
      0.8273,
      2.2367,
      0.8337,
      [-5.2194, 4.2574],
    ),
    c(
      "break_italy_surge_2022_2024",
      8.2557,
      2.6703,
      0.0103,
      1.2791,
      0.0000472,
      1.227,
      0.0000325,
      [5.4403, 11.071],
    ),
  ],
  vif: [
    v("d_rd_lag0", 3.1376),
    v("d_rd_lag1", 2.6564),
    v("d_rd_lag2", 2.2024),
    v("d_gdp_pc_1k", 3.1068),
    v("break_gfc_2008_2009", 1.2516),
    v("break_covid_2020_2021", 1.4516),
    v("break_italy_surge_2022_2024", 3.6743),
  ],
  joint_rd_test: {
    statistic: 1.1464,
    p_value: 0.3734,
    df_num: 3,
    df_denom: 11,
  },
  residual_diagnostics: {
    durbin_watson: 2.5925,
    ljung_box: {
      1: { statistic: 2.1116, p_value: 0.1462 },
      2: { statistic: 2.4724, p_value: 0.2905 },
    },
  },
  adf: IT_ADF_ALL,
  warnings: [],
};

const IT_ALL_AR1: FixedDlmModel = {
  country: "Italy",
  source_policy: "all_available",
  specification: "dynamic_ar1",
  n_obs: 19,
  n_parameters: 9,
  df_resid: 10,
  year_start: 2007,
  year_end: 2025,
  rd_lag_terms: RD_TERMS,
  break_terms: IT_BREAKS,
  fit: { r_squared: 0.7689, adj_r_squared: 0.584, aic: 90.95, bic: 99.45 },
  coefficients: [
    c(
      "const",
      0.6762,
      2.0477,
      0.7481,
      1.8599,
      0.7238,
      1.7323,
      0.7045,
      [-3.4678, 4.8202],
    ),
    c(
      "d_export_lag1",
      -0.1444,
      0.2219,
      0.5299,
      0.09,
      0.1396,
      0.0785,
      0.0955,
      [-0.3449, 0.0561],
    ),
    c(
      "d_rd_lag0",
      -28.7881,
      26.5824,
      0.3042,
      31.7218,
      0.3855,
      32.2427,
      0.3929,
      [-99.4687, 41.8924],
    ),
    c(
      "d_rd_lag1",
      24.3728,
      26.4855,
      0.3791,
      18.077,
      0.2073,
      17.4688,
      0.1932,
      [-15.9053, 64.6509],
    ),
    c(
      "d_rd_lag2",
      5.3646,
      22.1668,
      0.8137,
      12.4227,
      0.675,
      12.2188,
      0.67,
      [-22.315, 33.0442],
    ),
    c(
      "d_gdp_pc_1k",
      0.1254,
      0.466,
      0.7933,
      0.4904,
      0.8033,
      0.4837,
      0.8007,
      [-0.9673, 1.2182],
    ),
    c(
      "break_gfc_2008_2009",
      -1.4288,
      1.941,
      0.4786,
      1.5497,
      0.3782,
      1.4007,
      0.3317,
      [-4.8817, 2.024],
    ),
    c(
      "break_covid_2020_2021",
      -0.555,
      2.0518,
      0.7923,
      2.1373,
      0.8004,
      2.2075,
      0.8066,
      [-5.3171, 4.2072],
    ),
    c(
      "break_italy_surge_2022_2024",
      8.4608,
      2.7612,
      0.012,
      1.3263,
      0.0000805,
      1.2693,
      0.000056,
      [5.5055, 11.4161],
    ),
  ],
  vif: [
    v("d_export_lag1", 2.1005),
    v("d_rd_lag0", 3.3862),
    v("d_rd_lag1", 3.4165),
    v("d_rd_lag2", 2.4464),
    v("d_gdp_pc_1k", 3.6291),
    v("break_gfc_2008_2009", 1.3031),
    v("break_covid_2020_2021", 1.456),
    v("break_italy_surge_2022_2024", 3.7229),
  ],
  joint_rd_test: {
    statistic: 1.1797,
    p_value: 0.3659,
    df_num: 3,
    df_denom: 10,
  },
  residual_diagnostics: {
    durbin_watson: 2.5156,
    ljung_box: {
      1: { statistic: 1.6826, p_value: 0.1946 },
      2: { statistic: 2.1659, p_value: 0.3386 },
    },
  },
  adf: IT_ADF_ALL,
  warnings: [],
};

const FI_REAL_BASE: FixedDlmModel = {
  country: "Finland",
  source_policy: "real_only",
  specification: "baseline",
  n_obs: 16,
  n_parameters: 8,
  df_resid: 8,
  year_start: 2008,
  year_end: 2023,
  rd_lag_terms: RD_TERMS,
  break_terms: FI_BREAKS,
  fit: { r_squared: 0.6802, adj_r_squared: 0.4004, aic: 66.37, bic: 72.55 },
  coefficients: [
    c(
      "const",
      -1.8915,
      1.3396,
      0.1956,
      0.9503,
      0.0817,
      0.9435,
      0.0799,
      [-4.0829, 0.2999],
    ),
    c(
      "d_rd_lag0",
      2.0419,
      5.5249,
      0.7213,
      2.6343,
      0.4606,
      2.7875,
      0.4848,
      [-4.0328, 8.1166],
    ),
    c(
      "d_rd_lag1",
      -7.2674,
      5.2336,
      0.2024,
      6.0518,
      0.2641,
      6.1798,
      0.2734,
      [-21.2229, 6.6881],
    ),
    c(
      "d_rd_lag2",
      0.111,
      4.5823,
      0.9813,
      3.7551,
      0.9771,
      4.1222,
      0.9792,
      [-8.5483, 8.7703],
    ),
    c(
      "d_gdp_pc_1k",
      0.7005,
      0.3991,
      0.1173,
      0.433,
      0.1444,
      0.4447,
      0.1538,
      [-0.298, 1.699],
    ),
    c(
      "break_gfc_2008_2009",
      -1.3717,
      1.9812,
      0.5083,
      2.4044,
      0.584,
      2.143,
      0.54,
      [-6.9162, 4.1728],
    ),
    c(
      "break_covid_2020_2021",
      1.1393,
      1.5352,
      0.4792,
      0.4811,
      0.0454,
      0.3902,
      0.0193,
      [0.0299, 2.2487],
    ),
    c(
      "break_nokia_2009_2014",
      0.0428,
      1.3958,
      0.9763,
      0.6493,
      0.9491,
      0.707,
      0.9532,
      [-1.4545, 1.5401],
    ),
  ],
  vif: [
    v("d_rd_lag0", 3.2487),
    v("d_rd_lag1", 2.7498),
    v("d_rd_lag2", 2.1142),
    v("d_gdp_pc_1k", 2.5135),
    v("break_gfc_2008_2009", 2.5187),
    v("break_covid_2020_2021", 1.5124),
    v("break_nokia_2009_2014", 2.679),
  ],
  joint_rd_test: { statistic: 1.0229, p_value: 0.4322, df_num: 3, df_denom: 8 },
  residual_diagnostics: {
    durbin_watson: 2.6596,
    ljung_box: {
      1: { statistic: 4.2584, p_value: 0.0391 },
      2: { statistic: 4.3305, p_value: 0.1147 },
    },
  },
  adf: FI_ADF_REAL,
  warnings: ["nonstationary_diff", "autocorrelation", "small_sample"],
};

const FI_REAL_AR1: FixedDlmModel = {
  country: "Finland",
  source_policy: "real_only",
  specification: "dynamic_ar1",
  n_obs: 15,
  n_parameters: 9,
  df_resid: 6,
  year_start: 2009,
  year_end: 2023,
  rd_lag_terms: RD_TERMS,
  break_terms: FI_BREAKS,
  fit: { r_squared: 0.9841, adj_r_squared: 0.9629, aic: 20.42, bic: 26.79 },
  coefficients: [
    c(
      "const",
      -0.6762,
      0.3688,
      0.1164,
      0.4329,
      0.1693,
      0.4099,
      0.1501,
      [-1.7356, 0.3831],
    ),
    c(
      "d_export_lag1",
      0.1169,
      0.0759,
      0.1741,
      0.0409,
      0.0289,
      0.0348,
      0.0152,
      [0.0168, 0.2171],
    ),
    c(
      "d_rd_lag0",
      2.7602,
      1.3908,
      0.0944,
      1.2099,
      0.0627,
      1.169,
      0.0562,
      [-0.2003, 5.7207],
    ),
    c(
      "d_rd_lag1",
      0.1721,
      1.5538,
      0.9154,
      1.4583,
      0.9099,
      1.388,
      0.9054,
      [-3.3961, 3.7404],
    ),
    c(
      "d_rd_lag2",
      -2.8424,
      1.197,
      0.0552,
      1.3697,
      0.0833,
      1.3182,
      0.0745,
      [-6.1938, 0.5091],
    ),
    c(
      "d_gdp_pc_1k",
      0.1954,
      0.1128,
      0.134,
      0.1383,
      0.2074,
      0.1266,
      0.1736,
      [-0.1429, 0.5337],
    ),
    c(
      "break_gfc_2008_2009",
      -8.2412,
      0.911,
      0.000102,
      0.7842,
      0.0000436,
      0.7147,
      0.0000256,
      [-10.1601, -6.3222],
    ),
    c(
      "break_covid_2020_2021",
      0.5169,
      0.4016,
      0.2454,
      0.453,
      0.2973,
      0.2964,
      0.1318,
      [-0.5915, 1.6253],
    ),
    c(
      "break_nokia_2009_2014",
      0.46,
      0.3727,
      0.2633,
      0.3321,
      0.2153,
      0.2528,
      0.1186,
      [-0.3525, 1.2725],
    ),
  ],
  vif: [
    v("d_export_lag1", 2.2689),
    v("d_rd_lag0", 2.7101),
    v("d_rd_lag1", 3.8338),
    v("d_rd_lag2", 2.281),
    v("d_gdp_pc_1k", 3.1533),
    v("break_gfc_2008_2009", 4.5047),
    v("break_covid_2020_2021", 1.6255),
    v("break_nokia_2009_2014", 2.9078),
  ],
  joint_rd_test: {
    statistic: 10.2811,
    p_value: 0.00885,
    df_num: 3,
    df_denom: 6,
  },
  residual_diagnostics: {
    durbin_watson: 2.9246,
    ljung_box: {
      1: { statistic: 4.859, p_value: 0.0275 },
      2: { statistic: 5.668, p_value: 0.0588 },
    },
  },
  adf: FI_ADF_REAL,
  warnings: ["nonstationary_diff", "autocorrelation", "small_sample"],
};

const FI_ALL_BASE: FixedDlmModel = {
  country: "Finland",
  source_policy: "all_available",
  specification: "baseline",
  n_obs: 19,
  n_parameters: 8,
  df_resid: 11,
  year_start: 2007,
  year_end: 2025,
  rd_lag_terms: RD_TERMS,
  break_terms: FI_BREAKS,
  fit: { r_squared: 0.6647, adj_r_squared: 0.4514, aic: 74.28, bic: 81.84 },
  coefficients: [
    c(
      "const",
      -1.136,
      0.8959,
      0.231,
      0.6861,
      0.126,
      0.6987,
      0.1323,
      [-2.6461, 0.3741],
    ),
    c(
      "d_rd_lag0",
      2.6579,
      4.8887,
      0.5975,
      2.0161,
      0.2142,
      1.9246,
      0.1947,
      [-1.7796, 7.0954],
    ),
    c(
      "d_rd_lag1",
      -6.546,
      4.3587,
      0.1613,
      4.8872,
      0.2075,
      4.8948,
      0.2081,
      [-17.3026, 4.2107],
    ),
    c(
      "d_rd_lag2",
      0.9329,
      3.7615,
      0.8087,
      3.4854,
      0.7939,
      3.7369,
      0.8075,
      [-6.7386, 8.6043],
    ),
    c(
      "d_gdp_pc_1k",
      0.5485,
      0.3025,
      0.0971,
      0.3363,
      0.1311,
      0.3445,
      0.1397,
      [-0.1916, 1.2886],
    ),
    c(
      "break_gfc_2008_2009",
      -2.0303,
      1.6263,
      0.2378,
      2.1002,
      0.3545,
      1.8709,
      0.301,
      [-6.6529, 2.5922],
    ),
    c(
      "break_covid_2020_2021",
      0.582,
      1.24,
      0.648,
      0.4011,
      0.1747,
      0.3744,
      0.1483,
      [-0.3008, 1.4649],
    ),
    c(
      "break_nokia_2009_2014",
      -0.5316,
      1.09,
      0.6354,
      0.8017,
      0.5209,
      0.867,
      0.5523,
      [-2.2961, 1.233],
    ),
  ],
  vif: [
    v("d_rd_lag0", 3.2723),
    v("d_rd_lag1", 2.5757),
    v("d_rd_lag2", 1.9001),
    v("d_gdp_pc_1k", 1.9768),
    v("break_gfc_2008_2009", 2.1779),
    v("break_covid_2020_2021", 1.2663),
    v("break_nokia_2009_2014", 2.2446),
  ],
  joint_rd_test: { statistic: 1.1882, p_value: 0.359, df_num: 3, df_denom: 11 },
  residual_diagnostics: {
    durbin_watson: 2.5909,
    ljung_box: {
      1: { statistic: 2.1693, p_value: 0.1408 },
      2: { statistic: 2.1775, p_value: 0.3366 },
    },
  },
  adf: FI_ADF_ALL,
  warnings: ["nonstationary_diff"],
};

const FI_ALL_AR1: FixedDlmModel = {
  country: "Finland",
  source_policy: "all_available",
  specification: "dynamic_ar1",
  n_obs: 19,
  n_parameters: 9,
  df_resid: 10,
  year_start: 2007,
  year_end: 2025,
  rd_lag_terms: RD_TERMS,
  break_terms: FI_BREAKS,
  fit: { r_squared: 0.6794, adj_r_squared: 0.423, aic: 75.43, bic: 83.93 },
  coefficients: [
    c(
      "const",
      -1.1945,
      0.9228,
      0.2246,
      0.7543,
      0.1444,
      0.7765,
      0.155,
      [-2.8752, 0.4861],
    ),
    c(
      "d_export_lag1",
      -0.1624,
      0.2398,
      0.5136,
      0.2559,
      0.54,
      0.2639,
      0.552,
      [-0.7327, 0.4079],
    ),
    c(
      "d_rd_lag0",
      2.6155,
      5.014,
      0.6133,
      2.2255,
      0.2671,
      2.0535,
      0.2316,
      [-2.3432, 7.5742],
    ),
    c(
      "d_rd_lag1",
      -6.9833,
      4.5164,
      0.1531,
      5.8758,
      0.2621,
      6.1094,
      0.2796,
      [-20.0755, 6.1088],
    ),
    c(
      "d_rd_lag2",
      0.364,
      3.948,
      0.9284,
      3.2734,
      0.9137,
      3.4101,
      0.9171,
      [-6.9296, 7.6577],
    ),
    c(
      "d_gdp_pc_1k",
      0.5581,
      0.3105,
      0.1025,
      0.3298,
      0.1215,
      0.3418,
      0.1335,
      [-0.1769, 1.293],
    ),
    c(
      "break_gfc_2008_2009",
      -1.5813,
      1.7947,
      0.399,
      2.3789,
      0.5213,
      2.2927,
      0.5061,
      [-6.8818, 3.7192],
    ),
    c(
      "break_covid_2020_2021",
      0.669,
      1.2782,
      0.6121,
      0.502,
      0.2121,
      0.4863,
      0.1989,
      [-0.4494, 1.7875],
    ),
    c(
      "break_nokia_2009_2014",
      -0.8499,
      1.2127,
      0.4994,
      1.2363,
      0.5074,
      1.3803,
      0.5518,
      [-3.6047, 1.9048],
    ),
  ],
  vif: [
    v("d_export_lag1", 1.8406),
    v("d_rd_lag0", 3.2728),
    v("d_rd_lag1", 2.6295),
    v("d_rd_lag2", 1.9902),
    v("d_gdp_pc_1k", 1.9809),
    v("break_gfc_2008_2009", 2.522),
    v("break_covid_2020_2021", 1.2792),
    v("break_nokia_2009_2014", 2.6414),
  ],
  joint_rd_test: {
    statistic: 0.9903,
    p_value: 0.4363,
    df_num: 3,
    df_denom: 10,
  },
  residual_diagnostics: {
    durbin_watson: 2.2221,
    ljung_box: {
      1: { statistic: 0.4096, p_value: 0.5222 },
      2: { statistic: 1.185, p_value: 0.553 },
    },
  },
  adf: FI_ADF_ALL,
  warnings: ["nonstationary_diff"],
};

export const DLM_FIXED: Record<
  Country,
  Record<SourcePolicy, Record<DlmSpec, FixedDlmModel>>
> = {
  Italy: {
    real_only: { baseline: IT_REAL_BASE, dynamic_ar1: IT_REAL_AR1 },
    all_available: { baseline: IT_ALL_BASE, dynamic_ar1: IT_ALL_AR1 },
  },
  Finland: {
    real_only: { baseline: FI_REAL_BASE, dynamic_ar1: FI_REAL_AR1 },
    all_available: { baseline: FI_ALL_BASE, dynamic_ar1: FI_ALL_AR1 },
  },
};

export interface DlmComparisonRow {
  country: Country;
  old_N: number;
  old_DW: number;
  old_LB2_p: number;
  old_joint_RD_HC3_p: number;
  old_max_lag_VIF: number;
  real_N: number;
  real_DW: number;
  real_LB2_p: number;
  real_joint_RD_p: number;
  real_max_VIF: number;
  AR1_DW: number;
  AR1_LB2_p: number;
  AR1_joint_RD_p: number;
  all_N: number;
  all_DW: number;
  all_LB2_p: number;
  all_joint_RD_p: number;
}

export const DLM_COMPARISON: DlmComparisonRow[] = [
  {
    country: "Italy",
    old_N: 17,
    old_DW: 1.9798,
    old_LB2_p: 0.213,
    old_joint_RD_HC3_p: 0.0102,
    old_max_lag_VIF: 36.912,
    real_N: 16,
    real_DW: 2.6463,
    real_LB2_p: 0.2576,
    real_joint_RD_p: 0.591,
    real_max_VIF: 5.2367,
    AR1_DW: 2.5321,
    AR1_LB2_p: 0.4887,
    AR1_joint_RD_p: 0.7761,
    all_N: 19,
    all_DW: 2.5925,
    all_LB2_p: 0.2905,
    all_joint_RD_p: 0.3734,
  },
  {
    country: "Finland",
    old_N: 17,
    old_DW: 1.5847,
    old_LB2_p: 0.1427,
    old_joint_RD_HC3_p: 0.000575,
    old_max_lag_VIF: 65.879,
    real_N: 16,
    real_DW: 2.6596,
    real_LB2_p: 0.1147,
    real_joint_RD_p: 0.4322,
    real_max_VIF: 3.2487,
    AR1_DW: 2.9246,
    AR1_LB2_p: 0.0588,
    AR1_joint_RD_p: 0.00885,
    all_N: 19,
    all_DW: 2.5909,
    all_LB2_p: 0.3366,
    all_joint_RD_p: 0.359,
  },
];

export const DLM_FIXED_META = {
  generated_at: "2026-12-18",
  target: "Δ hitech_exports_usd ($B)",
  rd_lags: [0, 1, 2],
  control: "Δ gdp_ppp_percapita ($1k)",
  primary_policy: "real_only" as SourcePolicy,
  primary_bandwidth: 1,
  sensitivity_bandwidth: 2,
  small_sample_correction: true,
  use_t_distribution: true,
};

/** Two-sided 97.5% t critical values for the residual df that occur here. */
export const T_CRIT: Record<number, number> = {
  6: 2.4469,
  8: 2.306,
  10: 2.2281,
  11: 2.201,
};
