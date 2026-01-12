import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-pagination',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './pagination.component.html',
    styleUrls: ['./pagination.component.scss']
})
export class PaginationComponent {
    @Input() totalCount: number = 0;
    @Input() itemsPerPage: number = 9;
    @Input() currentPage: number = 1;

    get totalPages(): number {
        return Math.ceil(this.totalCount / this.itemsPerPage);
    }

    get startItem(): number {
        return (this.currentPage - 1) * this.itemsPerPage + 1;
    }

    get endItem(): number {
        return Math.min(this.currentPage * this.itemsPerPage, this.totalCount);
    }
}
