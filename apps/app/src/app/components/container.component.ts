import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatTabsModule } from '@angular/material/tabs';
import { AemMatCardComponent } from './angular-material/aem-mat-card.component';


// TypeScript interfaces matching the GraphQL response structure for the ContainerModel
interface ContainerModel {
  _path: string;
  creativities: Creativity[];
  page_area: string;
  label: string;
  propertyName: string;
}

// TypeScript interfaces matching the GraphQL response structure for the Creativities inside the ContainerModel
interface Creativity {
  __typename: string;
  _path: string;
  text: string;
  title: string;
  subtitle: string;
  description: RichTextModel;
  image: ImageModel;
  avatar: ImageModel;
  firstButtonLabel: string;
  secondButtonLabel: string;
  tabsLabel: string[];
  containers: ContainerModel[];
  listItemsTitle: string[];
  listItemsLine: string[];
  buttonLabel: string;
  buttonIcon: string;
}

interface ImageModel {
  _authorUrl: string;
  _publishUrl: string;
}

interface RichTextModel {
  html: string;
}

@Component({
  standalone: true,
  selector:    'container-aem',
  templateUrl: './container.component.html',
    imports: [CommonModule, MatTabsModule, AemMatCardComponent, MatListModule, MatButtonModule, MatIconModule]
})
export class AEMContainerComponent implements OnInit {

  @Input() component_path: string = '';
  @Input() page_area: string = '';
  @Input() propertyName: string = 'creativities';
  @Input() label: string = 'Container';
  creativities: Creativity[] = [];
  containerPath: string = '';


  private transformAuthorUrlsToPublishUrls(creativities: Creativity[]): void {
    for (const creativity of creativities) {
      if (creativity.image?._authorUrl) {
        creativity.image._publishUrl = creativity.image._authorUrl.replace(
          'http://localhost:4502',
          'https://localhost:8443'
        );
      }
      if (creativity.avatar?._authorUrl) {
        creativity.avatar._publishUrl = creativity.avatar._authorUrl.replace(
          'http://localhost:4502',
          'https://localhost:8443'
        );
      }
      // Recursively process nested containers
      if (creativity.containers) {
        for (const container of creativity.containers) {
          if (container.creativities) {
            this.transformAuthorUrlsToPublishUrls(container.creativities);
          }
        }
      }
    }
  }

  ngOnInit() {
    console.log("AEMContainerComponent ngOnInit");
    console.log("component_path: ", this.component_path);
    console.log("page_area: ", this.page_area);
    const aemMapfreBaseUrl = "/content/dam/my-project/en/mapfre";
    const getContainerComponents = async () => {
      const headers = new Headers();
      headers.append('Authorization', 'Basic YWRtaW46YWRtaW4=');
      headers.append('Content-Type', 'application/json');
      try {
        let componentPath = this.component_path;
        if (componentPath.startsWith(aemMapfreBaseUrl)) {
          componentPath = componentPath.replace(aemMapfreBaseUrl, "");
        }
        this.containerPath = aemMapfreBaseUrl + componentPath + (this.page_area ? "/" + this.page_area : "");
        console.log("containerPath: ", this.containerPath);
        const url = "https://localhost:8443/graphql/execute.json/my-project/container-by-path;path=" + this.containerPath;
        const response = await fetch(url, { headers });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const ContainerData = await response.json();

        console.log("ContainerData: ", ContainerData);

        if (ContainerData?.data?.containerByPath.item.creativities) {
          this.creativities = ContainerData.data?.containerByPath.item.creativities;
          // Transform _authorUrl to _publishUrl for all images
          this.transformAuthorUrlsToPublishUrls(this.creativities);
          for (const creativity of this.creativities) {
            console.log("Creativity: ", creativity);
          }
        } else {
          console.warn('Container data structure is invalid or empty:', ContainerData);

        }
      } catch (error) {
        console.error('Error fetching components data:', error);
      }
    };
    getContainerComponents();
  }
}