import { collection, getDocs } from 'firebase/firestore';

import { db, auth } from '../config/Firebase';

export async function listarUnidadesMedida() {
  if (!auth.currentUser) {
    throw new Error('Nenhum usuário autenticado.');
  }

  const unidadesRef = collection(db, 'unidadesMedida');
  const resultado = await getDocs(unidadesRef);

  return resultado.docs
    .map((item) => ({
      id: item.id,
      nome: item.data().nome,
    }))
    .sort((a, b) =>
      a.nome.localeCompare(b.nome, 'pt-BR')
    );
}