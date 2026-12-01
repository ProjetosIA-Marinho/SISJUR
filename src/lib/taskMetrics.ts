import { Task } from '../types';

const EXCLUDED_TYPES = ['holiday', 'routine'];

/**
 * Achata tarefas e subtarefas (em qualquer nível) numa lista única, para que
 * Dashboard e Gestão de Efetivo contem os processos com a mesma regra:
 * - cada item aparece uma única vez;
 * - subtarefa sem tipo/tags herda o tipo/tags da tarefa pai;
 * - itens cujo tipo (próprio ou herdado) é feriado/rotina são excluídos.
 */
export function flattenTasks(tasks: Task[]): Task[] {
  const list: Task[] = [];

  const visit = (task: Task, parent?: Task) => {
    const documentType = task.documentType || parent?.documentType || 'Outro';
    const tags = task.tags && task.tags.length > 0 ? task.tags : parent?.tags;
    const effective: Task = { ...task, documentType, tags };

    if (!EXCLUDED_TYPES.includes(documentType)) {
      list.push(effective);
    }
    task.subtasks?.forEach(st => visit(st, effective));
  };

  tasks.forEach(t => visit(t));
  return list;
}
