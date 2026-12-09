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
    orderBy,
    query,
    updateDoc,
    where
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { ClienteI } from '../api/dstvInterfaces';

@Injectable({
    providedIn: 'root'
})
export class ClienteService {

    private dbCliente: CollectionReference<DocumentData>;

    constructor(private firestore: Firestore, private injector: EnvironmentInjector) {
        this.dbCliente = collection(this.firestore, 'cliente');
    }

    getAll() {
        return runInInjectionContext(
            this.injector,
            () => collectionData(this.dbCliente, { idField: 'id' }) as Observable<ClienteI[]>
        );
    }

    get(id: string) {
        return runInInjectionContext(this.injector, () => {
            const clienteDocumentReference = doc(this.firestore, `cliente/${id}`);
            return docData(clienteDocumentReference, {
                idField: 'id',
            }) as Observable<ClienteI>;
        });
    }

    create(cliente: ClienteI) {
        return runInInjectionContext(this.injector, () => addDoc(this.dbCliente, cliente));
    }

    update(cliente: ClienteI) {
        return runInInjectionContext(this.injector, () => {
            const clienteDocumentReference = doc(
                this.firestore,
                `cliente/${cliente.id}`
            );
            return updateDoc(clienteDocumentReference, { ...cliente });
        });
    }

    delete(id: string) {
        return runInInjectionContext(this.injector, () => {
            const clienteDocumentReference = doc(this.firestore, `cliente/${id}`);
            return deleteDoc(clienteDocumentReference);
        });
    }

    getAllOrderByVencimento(): Promise<any> {
        return runInInjectionContext(this.injector, () => {
            const q = query(this.dbCliente, orderBy('dataVencimento'));
            return getDocs(q);
        });
    }

    getByServidor(servidorId: string) {
        return runInInjectionContext(this.injector, () => {
            const q = query(this.dbCliente, where('servidor.id', '==', servidorId));
            return getDocs(q);
        });
    }

    getByPlano(planoId: string) {
        return runInInjectionContext(this.injector, () => {
            const q = query(this.dbCliente, where('plano.id', '==', planoId));
            return getDocs(q);
        });
    }
}
