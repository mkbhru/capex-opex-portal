"use client";

import { useState } from "react";

export default function AITarEvaluation() {
  const [selectedFile, setSelectedFile] = useState<string>("");

  const evaluations = [
    {
      id: 1,
      tenderNo: "TND/2025/001",
      vendor: "Tech Solutions Pvt Ltd",
      technicalScore: 85,
      adminScore: 92,
      overallStatus: "Qualified",
      evaluatedDate: "2025-01-12",
    },
    {
      id: 2,
      tenderNo: "TND/2025/002",
      vendor: "Global Systems Inc",
      technicalScore: 78,
      adminScore: 88,
      overallStatus: "Qualified",
      evaluatedDate: "2025-01-14",
    },
    {
      id: 3,
      tenderNo: "TND/2025/003",
      vendor: "Digital Enterprises",
      technicalScore: 65,
      adminScore: 70,
      overallStatus: "Not Qualified",
      evaluatedDate: "2025-01-16",
    },
    {
      id: 4,
      tenderNo: "TND/2025/004",
      vendor: "Innovation Corp",
      technicalScore: 91,
      adminScore: 95,
      overallStatus: "Qualified",
      evaluatedDate: "2025-01-18",
    },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-600 font-semibold";
    if (score >= 70) return "text-blue-600 font-semibold";
    return "text-red-600 font-semibold";
  };

  const getStatusColor = (status: string) => {
    return status === "Qualified"
      ? "bg-green-100 text-green-800"
      : "bg-red-100 text-red-800";
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            AI TAR Evaluation
          </h1>
          <p className="text-slate-600">
            Technical and Administrative Review powered by AI
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-slate-800 mb-4">
                Upload Tender Documents for Evaluation
              </h2>

              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-slate-400 transition-colors cursor-pointer">
                <div className="flex flex-col items-center">
                  <svg
                    className="w-16 h-16 text-slate-400 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  <p className="text-slate-700 font-medium mb-2">
                    Drop your tender documents here or click to browse
                  </p>
                  <p className="text-sm text-slate-500">
                    Supports PDF, DOC, DOCX files up to 10MB
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-semibold text-slate-700 mb-3">
                  Evaluation Criteria
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <h4 className="font-medium text-slate-800 mb-2">Technical Evaluation</h4>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li>Technical Specifications Compliance</li>
                      <li>Past Performance and Experience</li>
                      <li>Technical Capability Assessment</li>
                      <li>Quality Standards Adherence</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <h4 className="font-medium text-slate-800 mb-2">Administrative Review</h4>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li>Document Completeness</li>
                      <li>Legal Compliance</li>
                      <li>Financial Standing</li>
                      <li>Certification Verification</li>
                    </ul>
                  </div>
                </div>
              </div>

              <button className="mt-6 w-full bg-slate-700 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
                Start AI Evaluation
              </button>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-200 rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">
                Evaluation Statistics
              </h2>
              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-lg">
                  <p className="text-sm text-slate-600 mb-1">Total Evaluations</p>
                  <p className="text-2xl font-bold text-slate-800">128</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm text-green-700 mb-1">Qualified Vendors</p>
                  <p className="text-2xl font-bold text-green-700">94</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg">
                  <p className="text-sm text-red-700 mb-1">Not Qualified</p>
                  <p className="text-2xl font-bold text-red-700">34</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-700 mb-1">Avg. Processing Time</p>
                  <p className="text-2xl font-bold text-blue-700">2.5 hrs</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
          <div className="p-6 border-b border-slate-200 bg-slate-50">
            <h2 className="text-xl font-semibold text-slate-800">
              Recent Evaluations
            </h2>
          </div>

          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-y border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                      Tender No.
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                      Vendor
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                      Technical Score
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                      Admin Score
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">
                      Evaluated Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {evaluations.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-sm font-medium text-slate-800">
                        {item.tenderNo}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">
                        {item.vendor}
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className={getScoreColor(item.technicalScore)}>
                          {item.technicalScore}%
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        <span className={getScoreColor(item.adminScore)}>
                          {item.adminScore}%
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                            item.overallStatus
                          )}`}
                        >
                          {item.overallStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600">
                        {item.evaluatedDate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-800">
            <span className="font-semibold">AI Disclaimer:</span> The AI evaluation is a preliminary assessment tool.
            Final decisions should be made after human review and verification of all criteria.
          </p>
        </div>
      </div>
    </div>
  );
}
