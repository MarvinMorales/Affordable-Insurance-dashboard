// install (please try to align the version of installed @nivo packages)
// yarn add @nivo/bar
import { ResponsiveBar } from "@nivo/bar";

// make sure parent container have a defined height when using
// responsive component, otherwise height will be 0 and
// no chart will be rendered.
// website examples showcase many properties,
// you'll often use just a few of them.

const datas = [
  {
    country: "AD",
    "hot dog": 27,
    "hot dogColor": "hsl(95, 70%, 50%)",
    burger: 84,
    burgerColor: "hsl(113, 70%, 50%)",
    sandwich: 178,
    sandwichColor: "hsl(244, 70%, 50%)",
    kebab: 136,
    kebabColor: "hsl(85, 70%, 50%)",
    fries: 114,
    friesColor: "hsl(275, 70%, 50%)",
    donut: 121,
    donutColor: "hsl(51, 70%, 50%)",
  },
  {
    country: "AE",
    "hot dog": 24,
    "hot dogColor": "hsl(59, 70%, 50%)",
    burger: 182,
    burgerColor: "hsl(42, 70%, 50%)",
    sandwich: 97,
    sandwichColor: "hsl(322, 70%, 50%)",
    kebab: 187,
    kebabColor: "hsl(86, 70%, 50%)",
    fries: 110,
    friesColor: "hsl(273, 70%, 50%)",
    donut: 178,
    donutColor: "hsl(71, 70%, 50%)",
  },
  {
    country: "AF",
    "hot dog": 121,
    "hot dogColor": "hsl(344, 70%, 50%)",
    burger: 45,
    burgerColor: "hsl(183, 70%, 50%)",
    sandwich: 87,
    sandwichColor: "hsl(41, 70%, 50%)",
    kebab: 159,
    kebabColor: "hsl(50, 70%, 50%)",
    fries: 136,
    friesColor: "hsl(356, 70%, 50%)",
    donut: 65,
    donutColor: "hsl(15, 70%, 50%)",
  },
  {
    country: "AG",
    "hot dog": 132,
    "hot dogColor": "hsl(24, 70%, 50%)",
    burger: 17,
    burgerColor: "hsl(32, 70%, 50%)",
    sandwich: 190,
    sandwichColor: "hsl(172, 70%, 50%)",
    kebab: 10,
    kebabColor: "hsl(273, 70%, 50%)",
    fries: 120,
    friesColor: "hsl(1, 70%, 50%)",
    donut: 195,
    donutColor: "hsl(80, 70%, 50%)",
  },
];

const MyResponsiveBar = ({ data }: any) => (
  <ResponsiveBar
    data={datas}
    keys={["hot dog", "burger", "sandwich", "kebab", "fries", "donut"]}
    indexBy="country"
    margin={{ top: 50, right: 130, bottom: 50, left: 60 }}
    padding={0.35}
    innerPadding={2}
    layout="horizontal"
    valueScale={{ type: "linear" }}
    indexScale={{ type: "band", round: true }}
    colors={{ scheme: "nivo" }}
    defs={[
      {
        id: "dots",
        type: "patternDots",
        background: "inherit",
        color: "#38bcb2",
        size: 4,
        padding: 1,
        stagger: true,
      },
      {
        id: "lines",
        type: "patternLines",
        background: "inherit",
        color: "#eed312",
        rotation: -45,
        lineWidth: 6,
        spacing: 10,
      },
    ]}
    fill={[
      {
        match: {
          id: "fries",
        },
        id: "dots",
      },
      {
        match: {
          id: "sandwich",
        },
        id: "lines",
      },
    ]}
    borderColor={{
      from: "color",
      modifiers: [["darker", 1.6]],
    }}
    axisTop={null}
    axisRight={null}
    axisBottom={{
      tickSize: 5,
      tickPadding: 5,
      tickRotation: 0,
      legend: "country",
      legendPosition: "middle",
      legendOffset: 32,
      truncateTickAt: 0,
    }}
    axisLeft={{
      tickSize: 5,
      tickPadding: 5,
      tickRotation: 0,
      legend: "food",
      legendPosition: "middle",
      legendOffset: -40,
      truncateTickAt: 0,
    }}
    labelSkipWidth={12}
    labelSkipHeight={12}
    labelTextColor={{
      from: "color",
      modifiers: [["darker", 1.6]],
    }}
    legends={[
      {
        dataFrom: "keys",
        anchor: "bottom-right",
        direction: "column",
        justify: false,
        translateX: 120,
        translateY: 0,
        itemsSpacing: 2,
        itemWidth: 100,
        itemHeight: 20,
        itemDirection: "left-to-right",
        itemOpacity: 0.85,
        symbolSize: 20,
        effects: [
          {
            on: "hover",
            style: {
              itemOpacity: 1,
            },
          },
        ],
      },
    ]}
    role="application"
    ariaLabel="Nivo bar chart demo"
    barAriaLabel={(e) =>
      e.id + ": " + e.formattedValue + " in country: " + e.indexValue
    }
  />
);

export default MyResponsiveBar;
