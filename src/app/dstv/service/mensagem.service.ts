import { EnvironmentInjector, Injectable, runInInjectionContext } from '@angular/core';
import {
    addDoc,
    collection,
    collectionData,
    CollectionReference,
    deleteDoc,
    doc,
    DocumentData,
    Firestore,
    getDocs,
    query,
    updateDoc,
    where
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { MensagemTemplateI } from '../api/dstvInterfaces';

@Injectable({ providedIn: 'root' })
export class MensagemService {
    private dbMensagem: CollectionReference<DocumentData>;

    constructor(private firestore: Firestore, private injector: EnvironmentInjector) {
        this.dbMensagem = collection(this.firestore, 'mensagem');
    }

    getAll(): Observable<MensagemTemplateI[]> {
        return runInInjectionContext(
            this.injector,
            () => collectionData(this.dbMensagem, { idField: 'id' }) as Observable<MensagemTemplateI[]>
        );
    }

    create(mensagem: MensagemTemplateI) {
        return runInInjectionContext(this.injector, () => {
            const payload = { ...mensagem, criadoEm: Date.now() };
            return addDoc(this.dbMensagem, payload);
        });
    }

    update(mensagem: MensagemTemplateI) {
        return runInInjectionContext(this.injector, () => {
            const ref = doc(this.firestore, `mensagem/${mensagem.id}`);
            return updateDoc(ref, { ...mensagem });
        });
    }

    delete(id: string) {
        return runInInjectionContext(this.injector, () => {
            const ref = doc(this.firestore, `mensagem/${id}`);
            return deleteDoc(ref);
        });
    }

    async getAtiva(): Promise<MensagemTemplateI | null> {
        const snap = await runInInjectionContext(this.injector, () => {
            const q = query(this.dbMensagem, where('ativo', '==', true));
            return getDocs(q);
        });
        if (snap.docs.length > 0) {
            const d = snap.docs[0];
            const data = d.data() as MensagemTemplateI;
            return { ...data, id: d.id };
        }
        return null;
    }
}
