import { Component, Input, Output, EventEmitter, HostListener, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DropdownItem } from '../../../models/dropdown-item.model';

@Component({
    selector: 'app-dropdown',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dropdown.component.html',
    styleUrl: './dropdown.component.scss'
})
export class DropdownComponent {
    @Input() label: string = '';
    @Input() items: DropdownItem[] = [];
    @Input() selectedKey: number | string | null = null;
    @Input() placeholder: string = 'Seçin...';

    @Output() selectionChange = new EventEmitter<DropdownItem>();

    isOpen: boolean = false;

    constructor(private elementRef: ElementRef) { }

    get selectedItem(): DropdownItem | undefined {
        return this.items.find(item => item.key === this.selectedKey);
    }

    toggleDropdown(event: Event) {
        this.isOpen = !this.isOpen;
    }

    selectOption(item: DropdownItem, event: Event) {
        this.selectedKey = item.key;
        this.isOpen = false;
        this.selectionChange.emit(item);
    }

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent) {
        if (!this.elementRef.nativeElement.contains(event.target)) {
            this.isOpen = false;
        }
    }
}
