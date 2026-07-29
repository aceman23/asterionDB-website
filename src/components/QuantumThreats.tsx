import React from 'react';
import { Shield, Lock, Database, AlertTriangle, ChevronDown } from 'lucide-react';

const barriers = [
  {
    number: 1,
    title: 'Tablespace File Acquisition',
    body: 'The attacker must obtain all tablespace files, each perfectly synchronized at the same Oracle System Change Number (SCN). While the database is running, those files are open and OS-locked; any external access attempt triggers monitoring alerts. Covertly exfiltrating a live, multi-file database in a professionally managed environment is operationally implausible.',
    connector: 'If defeated → attacker has all synchronized tablespace files',
  },
  {
    number: 2,
    title: 'PQC Decryption (The HNDL Bet)',
    body: 'The files may not be encrypted at all — in which case decryption is moot. If Oracle Transparent Data Encryption (TDE) is active, decryption produces raw Oracle internal page data: no file headers, no MIME types, no image boundaries. Just Oracle\'s internal block format.',
    connector: 'If defeated → attacker has decrypted binary tablespace data',
  },
  {
    number: 3,
    title: 'Database Engine Required',
    body: 'Oracle\'s binary page format cannot be parsed into usable data without Oracle itself. SecureFiles BLOBs have no file boundaries — they are LOB segments interleaved across data blocks. Reconstructing them offline requires deep Oracle-internals expertise and is not a routine capability, even for sophisticated nation-state actors.',
    connector: 'If defeated → attacker has a running Oracle instance with the data',
  },
  {
    number: 4,
    title: 'AsterionDB Access Control & Audit Layer',
    body: 'Once Oracle is running, the attacker is fully inside the AsterionDB security enclave. All data access traverses the API-first business logic layer, with authentication, role-based authorization, and audit logging. Bypassing it requires DBA credentials — a conventional privileged-identity problem entirely unrelated to quantum computing.',
    connector: null,
  },
];

const comparisonRows = [
  {
    scenario: 'Intercepts encrypted data in transit',
    fileSystem: 'Encrypted file captured; stored for later decryption',
    asterion: 'Encrypted traffic yields no locatable data object',
  },
  {
    scenario: 'Exfiltrates storage',
    fileSystem: 'Individual encrypted files copied silently',
    asterion: 'Must capture all tablespace files in a synchronized snapshot while OS-locked',
  },
  {
    scenario: 'Quantum decryption succeeds',
    fileSystem: 'Data immediately readable by a standard application',
    asterion: 'Decrypted binary is Oracle internal page format — unreadable without a running database',
  },
  {
    scenario: 'Runs Oracle on the exfiltrated data',
    fileSystem: 'N/A — data already accessible',
    asterion: 'Oracle reinstates the AsterionDB enclave; DBA credentials required to bypass',
  },
  {
    scenario: 'HNDL attack effectiveness',
    fileSystem: 'HIGH — short chain from ciphertext to intelligence',
    asterion: 'NEGLIGIBLE — quantum investment returns attacker to the credential problem',
    highlight: true,
  },
];

const conditions = [
  {
    title: 'Oracle TDE Active',
    body: 'Algorithm compliant with CNSA 2.0.',
  },
  {
    title: 'Backup & DR Rigor',
    body: 'FIPS 140-2/140-3 validated encryption; access controls equal to production.',
  },
  {
    title: 'API Layer Hardened',
    body: 'Input validation, parameterized queries, least-privilege roles, audit review.',
  },
  {
    title: 'DBA Credential Security',
    body: 'HSM-backed storage, privileged access workstations, session recording, anomaly detection.',
  },
];

const QuantumThreats: React.FC = () => {
  return (
    <div id="post-quantum">
      {/* 1a. Section Header */}
      <section className="bg-gradient-to-r from-gray-900 via-slate-800 to-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="scroll-animate text-sm font-semibold tracking-widest uppercase text-blue-400 mb-4">
            Post-Quantum Security
          </p>
          <h2 className="scroll-animate text-4xl md:text-5xl font-bold mb-6">
            Quantum-Resilient by Architecture, Not by Algorithm
          </h2>
          <p className="scroll-animate text-lg md:text-xl text-gray-300 max-w-4xl mx-auto">
            Why Quantum Computing and Harvest Now, Decrypt Later attacks cannot compromise data stored in AsterionDB.
          </p>
        </div>
      </section>

      {/* 1b. The Threat — Two Column Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="scroll-animate">
              <div className="flex items-center mb-4">
                <AlertTriangle className="w-6 h-6 text-red-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">The Harvest Now, Decrypt Later Threat</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                Adversaries — often nation-states — are collecting encrypted data today so they can decrypt it later,
                once cryptographically relevant quantum computers arrive. Any data expected to hold value for 10–20 years
                is at concrete, present-day risk.
              </p>
            </div>
            <div className="scroll-animate">
              <div className="flex items-center mb-4">
                <Lock className="w-6 h-6 text-amber-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Why File-System Data Is Vulnerable</h3>
              </div>
              <p className="text-gray-600 leading-relaxed text-lg">
                When unstructured data lives in a file system or object store, the chain from ciphertext to intelligence
                is short. Decrypt the file and a PDF opens in Acrobat, an image renders in a viewer, a DICOM study opens
                in imaging software. Text, images, PDFs, spreadsheets, DICOM, and AI model weights are all immediately
                usable the moment they're decrypted.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 1c. Central Finding Callout */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="scroll-animate bg-white border-l-4 border-blue-600 rounded-lg shadow-lg p-8 md:p-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Central Finding</h3>
            <p className="text-gray-700 text-lg md:text-xl leading-relaxed italic">
              An adversary who successfully uses a quantum computer to decrypt Oracle tablespace files gains nothing of
              intelligence value. They still cannot read the data without running the Oracle database engine — which
              immediately reinstates the full AsterionDB security enclave. The quantum computer returns the attacker to
              exactly the problem they started with: they need a database administrator password.
            </p>
          </div>
        </div>
      </section>

      {/* 1d. The Four Barriers */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="scroll-animate text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              The Four Barriers
            </h3>
            <p className="scroll-animate text-lg text-gray-600">
              Each barrier an attacker must defeat — and why quantum computing helps with at most one.
            </p>
          </div>

          <div className="space-y-0">
            {barriers.map((barrier, index) => (
              <div key={barrier.number} className="scroll-animate">
                {/* Barrier Card */}
                <div className="flex items-start gap-6 bg-white rounded-xl shadow-md p-6 md:p-8 border border-gray-100 hover-lift">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold shadow-md">
                      {barrier.number}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xl font-bold text-gray-900 mb-3">
                      Barrier {barrier.number} — {barrier.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {barrier.body}
                    </p>
                  </div>
                </div>

                {/* Connector */}
                {barrier.connector && (
                  <div className="flex flex-col items-center py-4">
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                    <p className="text-sm text-gray-500 italic mt-1 text-center px-4">
                      {barrier.connector}
                    </p>
                    {index < barriers.length - 2 && (
                      <ChevronDown className="w-5 h-5 text-gray-400 mt-1" />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1e. Threat Comparison Table */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="scroll-animate text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Threat Comparison
            </h3>
            <p className="scroll-animate text-lg text-gray-600">
              How each attack scenario plays out against file-system storage versus AsterionDB.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="scroll-animate hidden lg:block overflow-x-auto">
            <table className="w-full border-collapse" role="table">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="text-left px-6 py-4 font-semibold text-sm uppercase tracking-wider rounded-tl-lg">
                    Attack Scenario
                  </th>
                  <th className="text-left px-6 py-4 font-semibold text-sm uppercase tracking-wider">
                    File System / Object Storage
                  </th>
                  <th className="text-left px-6 py-4 font-semibold text-sm uppercase tracking-wider bg-blue-800 rounded-tr-lg">
                    AsterionDB / Oracle
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => (
                  <tr
                    key={index}
                    className={`border-b border-gray-200 ${row.highlight ? 'bg-gray-50 font-semibold' : ''}`}
                  >
                    <td className={`px-6 py-5 text-gray-900 ${row.highlight ? 'font-bold' : 'font-medium'}`}>
                      {row.scenario}
                    </td>
                    <td className={`px-6 py-5 ${row.highlight ? 'text-red-700' : 'text-gray-600'}`}>
                      {row.fileSystem}
                    </td>
                    <td className={`px-6 py-5 bg-blue-50 ${row.highlight ? 'text-blue-800 font-bold' : 'text-blue-700'}`}>
                      {row.asterion}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="lg:hidden space-y-6">
            {comparisonRows.map((row, index) => (
              <div
                key={index}
                className={`scroll-animate rounded-xl border p-6 ${row.highlight ? 'border-blue-300 bg-blue-50' : 'border-gray-200 bg-white'} shadow-sm`}
              >
                <h4 className={`font-bold mb-4 ${row.highlight ? 'text-blue-900 text-lg' : 'text-gray-900'}`}>
                  {row.scenario}
                </h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
                      File System / Object Storage
                    </p>
                    <p className={`text-sm ${row.highlight ? 'text-red-700 font-semibold' : 'text-gray-600'}`}>
                      {row.fileSystem}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-gray-100">
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1">
                      AsterionDB / Oracle
                    </p>
                    <p className={`text-sm ${row.highlight ? 'text-blue-800 font-bold' : 'text-blue-700'}`}>
                      {row.asterion}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 1f. Conditions Strip */}
      <section className="py-12 bg-gray-100 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h4 className="scroll-animate text-lg font-semibold text-gray-700 mb-6 text-center">
            Maintaining This Protection
          </h4>
          <div className="scroll-animate grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {conditions.map((condition, index) => (
              <div key={index} className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{condition.title}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{condition.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default QuantumThreats;
