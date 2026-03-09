export default function Home() {
  return (
    <div className="h-screen flex flex-col">{/* tambahkan flex flex-col jika punya anak lebih dari 1 */}
      <div className="h-[60px] flex-none bg-amber-300">{/* fix */}
        <span>ini header</span>
      </div>
      <div className="flex-1 min-h-0 bg-slate-900">{/* sisa */}
        <div className="h-full bg-slate-800 mx-8">
          <div className="h-full bg-slate-700 mx-8 flex flex-col">{/* lebih dari 1 anak */}
            <div className="h-[30px] flex-none">{/* fix */}
              saya pengganggu
            </div>
            <div className="flex-1 min-h-0 bg-slate-600 mx-8">{/* sisa */}
              <div className="h-full bg-slate-500 mx-8 flex flex-col">{/* lebih dari 1 anak */}
                <div className="flex-1 min-h-0 bg-slate-400 mx-8">{/* sisa */}
                  <div className="h-full bg-slate-300 mx-8 mx-8 flex flex-col">{/* lebih dari 1 anak */}
                    <div className="h-[30px] flex-none">saya diatas</div>{/* fix */}
                    <div className="flex-1 min-h-0 bg-slate-200 mx-8">{/* sisa */}
                      <div className="h-full overflow-y-auto bg-slate-100 mx-8 p-4">{/* scroll disini */}
                        <div className="h-[700px] bg-indigo-100 border-2 border-dashed border-indigo-300">
                          ini content
                        </div>
                      </div>
                    </div>
                    <div className="h-[30px] flex-none">kamu dibawah</div>{/* fix */}
                  </div>
                </div>
                <div className="h-[30px] flex-none">{/* fix */}
                  saya pengganggu
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-[40px] flex-none bg-amber-300">{/* fix */}
        <span>ini footer</span>
      </div>
    </div>
  );
}
