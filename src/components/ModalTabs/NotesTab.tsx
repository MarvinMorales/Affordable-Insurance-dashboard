import { FileText, Plus } from 'lucide-react';

export default function NotesTab({ showAddNote }: any) {
    return (
        <div className="min-h-[500px]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <FileText className="w-6 h-6 text-green-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Extra Notes</h3>
                </div>
                <button
                  onClick={undefined}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Note</span>
                </button>
              </div>

              <div className="space-y-4">
                {/* {editingClient.extraNotes.map((note) => (
                  <div key={note.id}>
                    {editingNote === note.id ? (
                      <div className="bg-white p-6 rounded-xl border-2 border-green-300 shadow-sm">
                        <input
                          type="text"
                          value={note.title}
                          onChange={(e) => updateNote(note.id, { title: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 mb-4"
                          placeholder="Note title"
                        />
                        <textarea
                          value={note.content}
                          onChange={(e) => updateNote(note.id, { content: e.target.value })}
                          rows={4}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 mb-4"
                          placeholder="Note content"
                        />
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={undefined}
                            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={undefined}
                            className="px-4 py-2 bg-green-600 text-white hover:bg-green-700 rounded-lg transition-colors"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="text-lg font-semibold text-gray-900 mb-2">{note.title}</h4>
                            <p className="text-gray-600 mb-3 whitespace-pre-wrap">{note.content}</p>
                            <div className="text-sm text-gray-500">
                              Created by {note.createdBy} on {new Date(note.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={undefined}
                              className="p-2 hover:bg-blue-50 rounded-full transition-colors"
                            >
                              <Edit3 className="w-4 h-4 text-blue-600" />
                            </button>
                            <button
                              onClick={undefined}
                              className="p-2 hover:bg-red-50 rounded-full transition-colors"
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))} */}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Birth Date</label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={""}
                      onChange={undefined}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {showAddNote && (
                  <div className="bg-white p-6 rounded-xl border-2 border-green-300 shadow-sm">
                    <input
                      type="text"
                      placeholder="Note title"
                      value={""}
                      onChange={undefined}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 mb-4"
                    />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      value={""}
                      onChange={undefined}
                    />
                  </div>
                    <textarea
                      placeholder="Note content"
                      value={""}
                      onChange={undefined}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 mb-4"
                    />
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={undefined}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={undefined}
                        className="px-4 py-2 bg-green-600 text-white hover:bg-green-700 rounded-lg transition-colors"
                      >
                        Add Note
                      </button>
                    </div>
                  </div>
                )}

                {/* {editingClient.extraNotes.length === 0 && !showAddNote && (
                  <div className="text-center py-12">
                    <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No notes available</h3>
                    <p className="text-gray-500">No additional notes have been added for this client.</p>
                  </div>
                )} */}
              </div>
            </div>
    );
}