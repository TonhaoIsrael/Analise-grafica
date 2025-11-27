import { useEffect, useState } from "react";
import Papa from "papaparse";

import { Bar, Pie, Bubble } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  Tooltip,
  Legend
);

interface TitanicRow {
  Survived: string;
  Pclass: string;
  Sex: string;
  Age: string;
  Fare: string;
}

export default function DashboardTitanic() {
  const [data, setData] = useState<TitanicRow[]>([]);

  useEffect(() => {
    Papa.parse("/Titanic-Dataset.csv", {
      download: true,
      header: true,
      complete: (result) => {
        setData(result.data as TitanicRow[]);
      },
    });
  }, []);

  if (data.length === 0) return <p>Carregando dados...</p>;

  const total = data.length;

  const survived = data.filter((p) => p.Survived === "1").length;
  const died = data.filter((p) => p.Survived === "0").length;

  const male = data.filter((p) => p.Sex === "male").length;
  const female = data.filter((p) => p.Sex === "female").length;

  const pct = (v: number) => ((v / total) * 100).toFixed(1);

  //  FAIXA ETÁRIA

  const ages = data
    .map((p) => parseFloat(p.Age))
    .filter((age) => !isNaN(age));

  const countRange = (min: number, max: number | null = null) => {
    if (max === null) return ages.filter((age) => age >= min).length;
    return ages.filter((age) => age >= min && age <= max).length;
  };

  const ageRanges = [
    countRange(0, 9),
    countRange(10, 19),
    countRange(20, 29),
    countRange(30, 39),
    countRange(40, 49),
    countRange(50, 59),
    countRange(60, 69),
    countRange(70, 79),
    countRange(80, null),
  ];

  const graficoIdades = {
    labels: [
      "0–9",
      "10–19",
      "20–29",
      "30–39",
      "40–49",
      "50–59",
      "60–69",
      "70–79",
      "80+",
    ],
    datasets: [
      {
        label: "Quantidade por Faixa Etária",
        data: ageRanges,
        backgroundColor: "rgba(54, 162, 235, 0.7)",
        borderWidth: 1,
      },
    ],
  };

  
  //  PIE — SOBREVIVÊNCIA
 

  const graficoSurvival = {
    labels: ["Sobreviveram", "Não sobreviveram"],
    datasets: [
      {
        data: [survived, died],
        backgroundColor: ["rgba(75, 192, 192, 0.8)", "rgba(255, 99, 132, 0.8)"],
      },
    ],
  };

  //  PIE — SEXO
  

  const graficoSexo = {
    labels: ["Homens", "Mulheres"],
    datasets: [
      {
        data: [male, female],
        backgroundColor: ["rgba(54, 162, 235, 0.8)", "rgba(255, 159, 64, 0.8)"],
      },
    ],
  };

  
  //  BUBBLE CHART — Idade × Tarifa × Sobrevivência × Sexo
  

  const bubbleData = data
    .map((p) => {
      const age = parseFloat(p.Age);
      const fare = parseFloat(p.Fare);
      const radius = p.Survived === "1" ? 10 : 4;

      if (isNaN(age) || isNaN(fare)) return null;

      return {
        x: age,
        y: fare,
        r: radius,
        sexo: p.Sex,
      };
    })
    .filter((p) => p !== null) as any[];

  const homens = bubbleData.filter((p) => p.sexo === "male");
  const mulheres = bubbleData.filter((p) => p.sexo === "female");

  const graficoBubble = {
    datasets: [
      {
        label: "Homens",
        data: homens,
        backgroundColor: "rgba(54, 162, 235, 0.7)",
      },
      {
        label: "Mulheres",
        data: mulheres,
        backgroundColor: "rgba(255, 99, 132, 0.7)",
      },
    ],
  };

  // RENDERIZAÇÃO

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Titanic Dataset</h1>

      {/* CARDS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 20,
          marginTop: 40,
          flexWrap: "wrap",
        }}
      >
        <Card title="Total de Passageiros" value={total} />
        <Card title="Sobreviventes" value={pct(survived) + "%"} />
        <Card title="Mortos" value={pct(died) + "%"} />
        <Card title="Homens" value={pct(male) + "%"} />
        <Card title="Mulheres" value={pct(female) + "%"} />
      </div>

      {/* GRÁFICOS PIZZA */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 50,
          marginTop: 60,
          flexWrap: "wrap",
        }}
      >
        <div style={{ width: 350 }}>
          <h3 style={{ textAlign: "center" }}>Sobreviventes x Mortos</h3>
          <Pie data={graficoSurvival} />
        </div>

        <div style={{ width: 350 }}>
          <h3 style={{ textAlign: "center" }}>Homens x Mulheres</h3>
          <Pie data={graficoSexo} />
        </div>
      </div>

      {/* 📊 BUBBLE CHART */}
      <div style={{ width: 900, margin: "60px auto" }}>
        <h3 style={{ textAlign: "center" }}>
          Idade × Tarifa × Sobrevivência × Sexo
        </h3>

        <Bubble
          data={graficoBubble}
          options={{
            scales: {
              x: { title: { display: true, text: "Idade (anos)" } },
              y: { title: { display: true, text: "Tarifa (Fare)" } },
            },
            plugins: {
              tooltip: {
                callbacks: {
                  label: (ctx) => {
                    const raw = ctx.raw as any;

                    const age = raw?.x ?? "N/A";
                    const fare = raw?.y ?? "N/A";
                    const survived = raw?.r > 5 ? "Sim" : "Não";
                    const sexo = ctx.dataset.label;

                    return `${sexo} — Idade: ${age}, Tarifa: $${fare}, Sobreviveu: ${survived}`;
                  },

                },
              },
            },
          }}
        />
      </div>

      {/*  BAR — FAIXA ETÁRIA */}
      <div style={{ width: 900, margin: "60px auto" }}>
        <h3 style={{ textAlign: "center" }}>Distribuição de Idade dos Passageiros</h3>

        <Bar
          data={graficoIdades}
          options={{
            responsive: true,
            scales: { y: { beginAtZero: true } },
          }}
        />
      </div>

      {/* TEXTO */}
      <div style={{ marginTop: 50, textAlign: "center", padding: "0 20px" }}>
        <h2>Resumo da Análise</h2>
        <p style={{ fontSize: 16, maxWidth: 700, margin: "0 auto" }}>
          Do total de {total} passageiros, {pct(survived)}% sobreviveram e{" "}
          {pct(died)}% morreram. A maioria tinha entre 20 e 39 anos.
          O Bubble Chart mostra claramente que tarifas mais altas eram pagas por adultos
          e passageiros da 1ª classe — que também tinham maior taxa de sobrevivência.
        </p>
      </div>
    </div>
  );
}

function Card({ title, value }: { title: string; value: string | number }) {
  return (
    <div
      style={{
        width: 180,
        padding: 20,
        borderRadius: 12,
        background: "#884343ff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <h4 style={{ margin: 0, fontSize: 14, color: "#000000ff" }}>{title}</h4>
      <p style={{ marginTop: 10, fontSize: 22, fontWeight: "bold" }}>{value}</p>
    </div>
  );
}
