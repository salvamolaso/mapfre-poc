import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

interface ImageModel {
  _authorUrl?: string;
  _publishUrl?: string;
}

interface RichTextModel {
  html?: string;
}

@Component({
  standalone: true,
  selector: 'aem-mat-card',
  templateUrl: './aem-mat-card.component.html',
  imports: [CommonModule, MatCardModule, MatButtonModule]
})
export class AemMatCardComponent implements OnInit {
  @Input() title: string = "";
  @Input() subtitle: string = "";
  @Input() description: string | RichTextModel = "";
  @Input() image: string | ImageModel = "";
  @Input() avatar: string | ImageModel = "";
  @Input() _path: string = "";
  @Input() firstButtonLabel: string = "";
  @Input() secondButtonLabel: string = "";

  ngOnInit() {
    console.log("Card initialized with title: ", this.title);
  }

  /**
   * Get image URL from either string or ImageModel
   */
  getImageUrl(image: string | ImageModel): string {
    if (!image) return "";
    if (typeof image === 'string') return image;
    return image._publishUrl || image._authorUrl || "";
  }

  /**
   * Get description HTML content
   */
  getDescriptionHtml(): string {
    if (!this.description) return "";
    if (typeof this.description === 'string') return this.description;
    return this.description.html || "";
  }

  /**
   * Check if description is RichTextModel
   */
  isRichText(): boolean {
    return typeof this.description === 'object' && this.description !== null && 'html' in this.description;
  }
}
