import { EnvironmentInjector, Injectable, runInInjectionContext } from '@angular/core';
import { ServidorI } from './../api/dstvInterfaces';
import {
    addDoc,
    collection,
    collectionData,
    CollectionReference,
    deleteDoc,
    doc,
    docData,
    DocumentData,
    DocumentReference,
    Firestore,
    updateDoc,
    writeBatch
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class ServidorFireService {
    private dbServidor: CollectionReference<DocumentData>;

    constructor(private firestore: Firestore, private injector: EnvironmentInjector) {
        this.dbServidor = collection(this.firestore, 'servidor');
    }

    getAll() {
        return runInInjectionContext(
            this.injector,
            () => collectionData(this.dbServidor, { idField: 'id' }) as Observable<ServidorI[]>
        );
    }

    get(id: string) {
        return runInInjectionContext(this.injector, () => {
            const servidorDocumentReference = doc(this.firestore, `servidor/${id}`);
            return docData(servidorDocumentReference, {
                idField: 'id',
            }) as Observable<ServidorI>;
        });
    }

    create(servidor: ServidorI) {
        return runInInjectionContext(this.injector, () => addDoc(this.dbServidor, servidor));
    }

    update(servidor: ServidorI) {
        return runInInjectionContext(this.injector, () => {
            const servidorDocumentReference = doc(
                this.firestore,
                `servidor/${servidor.id}`
            );
            return updateDoc(servidorDocumentReference, { ...servidor });
        });
    }

    delete(id: string) {
        return runInInjectionContext(this.injector, () => {
            const servidorDocumentReference = doc(this.firestore, `servidor/${id}`);
            return deleteDoc(servidorDocumentReference);
        });
    }

    public deleteMultiple(servidor: DocumentReference<ServidorI>[]) {
        return runInInjectionContext(this.injector, () => {
            const batch = writeBatch(this.firestore);

            servidor.forEach((elem) => {
                batch.delete(elem);
            });

            return batch.commit();
        });
    }
}
