import { AlertCircle, Plus } from 'lucide-react';

export default function TasksTab({ showAddTask }: any) {
    return (
        <div className="min-h-[500px]">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Pending Tasks</h3>
                </div>
                <button
                  onClick={undefined}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Task</span>
                </button>
              </div>

              <div className="space-y-4">
                {/* {editingClient.pendingTasks.map((task) => (
                  <div key={task.id}>
                    {editingTask === task.id ? (
                      <div className="bg-white p-6 rounded-xl border-2 border-red-300 shadow-sm">
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <input
                            type="text"
                            value={task.title}
                            onChange={undefined}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                            placeholder="Task title"
                          />
                          <select
                            value={task.priority}
                            onChange={undefined}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          >
                            <option value="low">Low Priority</option>
                            <option value="medium">Medium Priority</option>
                            <option value="high">High Priority</option>
                          </select>
                        </div>
                        <textarea
                          rows={3}
                          onChange={undefined}
                          value={task.description}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 mb-4"
                          placeholder="Task description"
                        />
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <input
                            type="date"
                            value={task.dueDate}
                            onChange={undefined}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                          />
                          <input
                            type="text"
                            value={task.assignedTo}
                            onChange={(e) => updateTask(task.id, { assignedTo: e.target.value })}
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                            placeholder="Assigned to"
                          />
                        </div>
                        <div className="flex justify-end space-x-2">
                          <button
                            onClick={undefined}
                            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={undefined}
                            className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h4 className="text-lg font-semibold text-gray-900">{task.title}</h4>
                              <span className={`px-3 py-1 text-xs font-medium rounded-full border ${priorityColors[task.priority]}`}>
                                {task.priority} priority
                              </span>
                            </div>
                            <p className="text-gray-600 mb-3">{task.description}</p>
                            <div className="flex items-center space-x-6 text-sm text-gray-500">
                              <div className="flex items-center space-x-1">
                                <Calendar className="w-4 h-4" />
                                <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <User className="w-4 h-4" />
                                <span>Assigned to: {task.assignedTo}</span>
                              </div>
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

                {showAddTask && (
                  <div className="bg-white p-6 rounded-xl border-2 border-red-300 shadow-sm">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <input
                        type="text"
                        placeholder="Task title"
                        value={""}
                        onChange={undefined}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      />
                      <select
                        value={""}
                        onChange={undefined}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      >
                        <option value="low">Low Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="high">High Priority</option>
                      </select>
                    </div>
                    <textarea
                      rows={3}
                      placeholder="Task description"
                      value={""}
                      onChange={undefined}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 mb-4"
                    />
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <input
                        type="date"
                        value={""}
                        onChange={undefined}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      />
                      <input
                        type="text"
                        placeholder="Assigned to"
                        value={""}
                        onChange={undefined}
                        className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={undefined}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={undefined}
                        className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors"
                      >
                        Add Task
                      </button>
                    </div>
                  </div>
                )}

                {/* {editingClient.pendingTasks.length === 0 && !showAddTask && (
                  <div className="text-center py-12">
                    <AlertCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No pending tasks</h3>
                    <p className="text-gray-500">This client has no pending tasks at the moment.</p>
                  </div>
                )} */}
              </div>
            </div>
    )
}