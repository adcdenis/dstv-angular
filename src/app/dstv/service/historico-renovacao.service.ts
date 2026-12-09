import { EnvironmentInjector, Injectable, runInInjectionContext } from '@angular/core';
import {
    addDoc,
    collection,
    collectionData,
    CollectionReference,
    deleteDoc,
    doc,
    docData,
    DocumentData,
    Firestore,
    getDocs,
    query,
    updateDoc,
    where,
    orderBy
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { HistoricoRenovacaoI } from '../api/dstvInterfaces';

@Injectable({
    providedIn: 'root'
})
export class HistoricoRenovacaoService {

    private dbHistorico: CollectionReference<DocumentData>;

    constructor(private firestore: Firestore, private injector: EnvironmentInjector) {
        this.dbHistorico = collection(this.firestore, 'historico-renovacoes');
    }

    getAll() {
        return runInInjectionContext(
            this.injector,
            () => collectionData(this.dbHistorico, { idField: 'id' }) as Observable<HistoricoRenovacaoI[]>
        );
    }

    get(id: string) {
        return runInInjectionContext(this.injector, () => {
            const historicoDocumentReference = doc(this.firestore, `historico-renovacoes/${id}`);
            return docData(historicoDocumentReference, {
                idField: 'id',
            }) as Observable<HistoricoRenovacaoI>;
        });
    }

    create(historico: HistoricoRenovacaoI) {
        return runInInjectionContext(this.injector, () => addDoc(this.dbHistorico, historico));
    }

    update(historico: HistoricoRenovacaoI) {
        return runInInjectionContext(this.injector, () => {
            const historicoDocumentReference = doc(
                this.firestore,
                `historico-renovacoes/${historico.id}`
            );
            return updateDoc(historicoDocumentReference, { ...historico });
        });
    }

    delete(id: string) {
        return runInInjectionContext(this.injector, () => {
            const historicoDocumentReference = doc(this.firestore, `historico-renovacoes/${id}`);
            return deleteDoc(historicoDocumentReference);
        });
    }

    getAllOrderByDataRenovacao(): Promise<any> {
        return runInInjectionContext(this.injector, () => {
            const q = query(this.dbHistorico, orderBy('dataHoraRenovacao', 'desc'));
            return getDocs(q);
        });
    }

    getByCliente(clienteId: string) {
        return runInInjectionContext(this.injector, () => {
            const q = query(this.dbHistorico, where('cliente.id', '==', clienteId));
            return getDocs(q);
        });
    }

    getByPlano(planoId: string) {
        return runInInjectionContext(this.injector, () => {
            const q = query(this.dbHistorico, where('plano.id', '==', planoId));
            return getDocs(q);
        });
    }

    getByServidor(servidorId: string) {
        return runInInjectionContext(this.injector, () => {
            const q = query(this.dbHistorico, where('servidor.id', '==', servidorId));
            return getDocs(q);
        });
    }

    getByPeriodo(dataInicio: Date, dataFim: Date) {
        return runInInjectionContext(this.injector, () => {
            const q = query(
                this.dbHistorico,
                where('dataHoraRenovacao', '>=', dataInicio),
                where('dataHoraRenovacao', '<=', dataFim),
                orderBy('dataHoraRenovacao', 'desc')
            );
            return getDocs(q);
        });
    }

    async getByFiltros(clienteId?: string, planoId?: string, servidorId?: string, dataInicio?: Date, dataFim?: Date) {
        const temMultiplosFiltros = (clienteId ? 1 : 0) + (planoId ? 1 : 0) + (servidorId ? 1 : 0) + (dataInicio && dataFim ? 1 : 0) > 1;

        if (temMultiplosFiltros) {
            const querySnapshot = await runInInjectionContext(this.injector, () => {
                const q = query(this.dbHistorico, orderBy('dataHoraRenovacao', 'desc'));
                return getDocs(q);
            });

            let resultados = querySnapshot.docs;

            if (clienteId) {
                resultados = resultados.filter(doc => {
                    const data = doc.data();
                    return data['cliente'] && data['cliente'].id === clienteId;
                });
            }

            if (planoId) {
                resultados = resultados.filter(doc => {
                    const data = doc.data();
                    return data['plano'] && data['plano'].id === planoId;
                });
            }

            if (servidorId) {
                resultados = resultados.filter(doc => {
                    const data = doc.data();
                    return data['servidor'] && data['servidor'].id === servidorId;
                });
            }

            if (dataInicio && dataFim) {
                resultados = resultados.filter(doc => {
                    const data = doc.data();
                    const dataRenovacao = data['dataHoraRenovacao'];
                    if (!dataRenovacao) return false;

                    const dataRenovacaoDate = dataRenovacao.seconds
                        ? new Date(dataRenovacao.seconds * 1000)
                        : dataRenovacao;

                    return dataRenovacaoDate >= dataInicio && dataRenovacaoDate <= dataFim;
                });
            }

            return querySnapshot;
        } else {
            return runInInjectionContext(this.injector, () => {
                const filtros: any[] = [];

                if (clienteId) {
                    filtros.push(where('cliente.id', '==', clienteId));
                }

                if (planoId) {
                    filtros.push(where('plano.id', '==', planoId));
                }

                if (servidorId) {
                    filtros.push(where('servidor.id', '==', servidorId));
                }

                if (dataInicio && dataFim) {
                    filtros.push(where('dataHoraRenovacao', '>=', dataInicio));
                    filtros.push(where('dataHoraRenovacao', '<=', dataFim));
                }

                filtros.push(orderBy('dataHoraRenovacao', 'desc'));

                const q = query(this.dbHistorico, ...filtros);
                return getDocs(q);
            });
        }
    }
}
