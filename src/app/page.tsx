"use client"

import { useState } from "react"
import Image from "next/image"

export default function Home() {
  const [height, setHeight] = useState(185)
  const [weight, setWeight] = useState(80)

  const bmi = (weight / Math.pow(height / 100, 2)).toFixed(1)

  const bmiText =
    Number(bmi) < 18.5
      ? "underweight"
      : Number(bmi) < 25
      ? "a healthy weight"
      : Number(bmi) < 30
      ? "overweight"
      : "obese"

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-white px-6 py-12">
      {/* Top section */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-2">
        {/* Left text */}
        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Body Mass <br /> Index Calculator
          </h1>

          <p className="mt-6 max-w-md text-slate-600">
            Better understand your weight in relation to your height using
            our body mass index (BMI) calculator. While BMI is not the sole
            determinant of a healthy weight, it offers a valuable starting
            point to evaluate your overall health.
          </p>
        </div>

        {/* BMI card */}
        <div className="rounded-2xl bg-white p-6 shadow-xl">
          <h3 className="mb-4 text-sm font-semibold text-slate-700">
            Enter your details below
          </h3>

          {/* Inputs */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-slate-500">Height</label>
              <div className="mt-1 flex items-center rounded-lg border px-3 py-2">
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full outline-none"
                />
                <span className="ml-2 text-sm text-blue-600">cm</span>
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-500">Weight</label>
              <div className="mt-1 flex items-center rounded-lg border px-3 py-2">
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full outline-none"
                />
                <span className="ml-2 text-sm text-blue-600">kg</span>
              </div>
            </div>
          </div>

          {/* Result */}
          <div className="mt-6 rounded-xl bg-blue-600 p-5 text-white">
            <p className="text-sm">Your BMI is...</p>
            <p className="mt-2 text-4xl font-bold">{bmi}</p>
            <p className="mt-2 text-sm">
              Your BMI suggests you’re {bmiText}.
            </p>
          </div>
        </div>
      </section>

      {/* Middle section */}
      <section className="mx-auto mt-20 grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2">
        {/* Image */}
        <div className="relative mx-auto h-[320px] w-[320px] overflow-hidden rounded-2xl border-4 border-purple-500">
          <Image
            src="/man-eating.jpg"
            alt="Healthy eating"
            fill
            className="object-cover"
          />
        </div>

        {/* Explanation */}
        <div>
          <h2 className="text-3xl font-bold text-slate-800">
            What your BMI result means
          </h2>
          <p className="mt-6 text-slate-600">
            A BMI range of 18.5 to 24.9 is considered a “healthy weight.”
            Maintaining a healthy weight may lower your chances of
            experiencing health issues later on, such as obesity and type 2
            diabetes. Aim for a nutritious diet with reduced fat and sugar,
            incorporating plenty of fruits and vegetables.
          </p>
        </div>
      </section>

      {/* Bottom features */}
      <section className="mx-auto mt-24 grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
        {[
          {
            title: "Healthy eating",
            text: "Healthy eating promotes weight control, disease prevention, better digestion, immunity, mental clarity, and mood.",
          },
          {
            title: "Regular exercise",
            text: "Exercise improves fitness, aids weight control, elevates mood, and reduces disease risk.",
          },
          {
            title: "Adequate sleep",
            text: "Sleep enhances mental clarity, emotional stability, and physical wellness.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-xl bg-white p-6 shadow-md"
          >
            <h4 className="font-semibold text-slate-800">{item.title}</h4>
            <p className="mt-3 text-sm text-slate-600">{item.text}</p>
          </div>
        ))}
      </section>
    </main>
  )
}
