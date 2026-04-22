import { query } from '@/lib/db';
import ExportButtons from '@/components/ExportButtons';

// Define the structure of our table data
interface MedicalTestRow {
  name: string;
  category: string;
  unit: string;
  normalmin: number;
  normalmax: number;
}

export default async function Home() {
  let tests: MedicalTestRow[] = [];
  let error: string | null = null;

  try {
    // Requirements: Use a JOIN to show Name instead of ID
    const result = await query(`
      SELECT 
        mt.name, 
        tc.name AS category, 
        u.name AS unit, 
        mt.normalmin, 
        mt.normalmax
      FROM medicaltests mt
      JOIN testcategories tc ON mt.idcategory = tc.id
      JOIN uom u ON mt.iduom = u.id;
    `);
    tests = result.rows as MedicalTestRow[];
  } catch (err) {
    console.error(err);
    error = "Unable to connect to the database. Please check your credentials.";
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8 md:p-16">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Medical Test Management
            </h1>
            <p className="text-slate-500 mt-1">Laboratory reference ranges and diagnostic categories.</p>
          </div>
          
          {/* Only show buttons if we have data */}
          {!error && <ExportButtons data={tests} />}
        </header>

        {/* Error Handling */}
        {error ? (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded shadow-sm">
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-slate-200">
            <table className="w-full border-collapse">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Test Name</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Unit</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-widest">Reference Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tests.map((test, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/50 transition-colors group">
                    <td className="px-6 py-4 text-sm font-semibold text-slate-800">{test.name}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 uppercase">
                        {test.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 font-mono italic">{test.unit}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      <span className="font-medium text-slate-900">{test.normalmin}</span> 
                      <span className="mx-2 text-slate-400">—</span> 
                      <span className="font-medium text-slate-900">{test.normalmax}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {tests.length === 0 && (
              <div className="p-20 text-center text-slate-400">
                No medical tests found in the database.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}