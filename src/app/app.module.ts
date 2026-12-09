import { HashLocationStrategy, LocationStrategy } from '@angular/common';
import { NgModule } from '@angular/core';
import { environment } from '../environments/environment';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NotfoundComponent } from './dstv/components/notfound/notfound.component';
import { CountryService } from './dstv/service/country.service';
import { CustomerService } from './dstv/service/customer.service';
import { EventService } from './dstv/service/event.service';
import { IconService } from './dstv/service/icon.service';
import { NodeService } from './dstv/service/node.service';
import { PhotoService } from './dstv/service/photo.service';
import { ProductService } from './dstv/service/product.service';
import { AppLayoutModule } from './layout/app.layout.module';

import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { FIREBASE_OPTIONS } from '@angular/fire/compat';
import { providePrimeNG } from 'primeng/config';
import { definePreset } from '@primeuix/themes';
import Lara from '@primeuix/themes/lara';

const DstvLaraIndigo = definePreset(Lara, {
    semantic: {
        primary: {
            50: '{indigo.50}',
            100: '{indigo.100}',
            200: '{indigo.200}',
            300: '{indigo.300}',
            400: '{indigo.400}',
            500: '{indigo.500}',
            600: '{indigo.600}',
            700: '{indigo.700}',
            800: '{indigo.800}',
            900: '{indigo.900}',
            950: '{indigo.950}',
        },
    },
});

@NgModule({
    declarations: [AppComponent, NotfoundComponent],
    imports: [
        AppRoutingModule,
        AppLayoutModule,
        AngularFireAuthModule,
    ],
    providers: [
        { provide: LocationStrategy, useClass: HashLocationStrategy },
        CountryService,
        CustomerService,
        EventService,
        IconService,
        NodeService,
        PhotoService,
        ProductService,
        { provide: FIREBASE_OPTIONS, useValue: environment.firebase },
        provideFirebaseApp(() => initializeApp(environment.firebase)),
        provideFirestore(() => getFirestore()),
        provideAuth(() => getAuth()),
        providePrimeNG({
            license: environment.primeuiLicense,
            ripple: true,
            theme: {
                preset: DstvLaraIndigo,
                options: {
                    darkModeSelector: '.app-dark',
                },
            },
        }),
    ],
    bootstrap: [AppComponent],
})
export class AppModule {}
