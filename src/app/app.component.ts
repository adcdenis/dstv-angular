import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { PrimeNG } from 'primeng/config';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent implements OnInit {

    menuMode = 'static';

    constructor(private primeng: PrimeNG) { }

    ngOnInit() {
        this.primeng.ripple.set(true);
        document.documentElement.style.fontSize = '14px';
    }
}
