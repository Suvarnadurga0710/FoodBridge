import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { FoodDonationRequest } from '../models/food-donation-request';
import { FoodDonationResponse } from '../models/food-donation-response';

@Injectable({
  providedIn: 'root'
})
export class FoodDonationService {

  private http = inject(HttpClient);

  private api = environment.apiUrl + '/donations';

  donateFood(request: FoodDonationRequest): Observable<FoodDonationResponse> {

    return this.http.post<FoodDonationResponse>(
      this.api,
      request
    );

  }

  getAvailableDonations(): Observable<FoodDonationResponse[]> {

    return this.http.get<FoodDonationResponse[]>(
      `${this.api}/available`
    );

  }

  getDonationsByDonor(
    donorId: number
  ): Observable<FoodDonationResponse[]> {

    return this.http.get<FoodDonationResponse[]>(
      `${this.api}/donor/${donorId}`
    );

  }

  getReservationsByNgo() {
  return this.http.get<FoodDonationResponse[]>(
    `${this.api}/ngo`
  );
}

  getVolunteerPendingDonations(): Observable<FoodDonationResponse[]> {

    return this.http.get<FoodDonationResponse[]>(
      `${this.api}/volunteer-pending`
    );

  }

  reserveDonation(
  donationId: number
): Observable<FoodDonationResponse> {

  return this.http.put<FoodDonationResponse>(
    `${this.api}/${donationId}/reserve`,
    {}
  );

}

  ngoPickup(
    id: number
  ): Observable<FoodDonationResponse> {

    return this.http.put<FoodDonationResponse>(
      `${this.api}/${id}/ngo-pickup`,
      {}
    );

  }

  volunteerPickupDonation(
    id: number
  ): Observable<FoodDonationResponse> {

    return this.http.put<FoodDonationResponse>(
      `${this.api}/${id}/volunteer-pickup`,
      {}
    );

  }

  deliverDonation(
    id: number
  ): Observable<FoodDonationResponse> {

    return this.http.put<FoodDonationResponse>(
      `${this.api}/${id}/deliver`,
      {}
    );

  }
  getVolunteerHistory(): Observable<FoodDonationResponse[]> {

  return this.http.get<FoodDonationResponse[]>(
    `${this.api}/volunteer-history`
  );

}

 aquaPickup(
  id: number
): Observable<FoodDonationResponse> {

  return this.http.put<FoodDonationResponse>(
    `${this.api}/${id}/aqua-pickup`,
    {}
  );

  }
  getDeliveredDonations(): Observable<FoodDonationResponse[]> {

  return this.http.get<FoodDonationResponse[]>(
    `${this.api}/delivered`
  );

}

getResourceHistory(): Observable<FoodDonationResponse[]> {

  return this.http.get<FoodDonationResponse[]>(
    `${this.api}/resource-history`
  );

}
// Aqua Feed
getAquaFeedDonations(): Observable<FoodDonationResponse[]> {

  return this.http.get<FoodDonationResponse[]>(
    `${this.api}/aqua`
  );

}
getAquaHistory(): Observable<FoodDonationResponse[]> {

  return this.http.get<FoodDonationResponse[]>(
    `${this.api}/aqua-history`
  );

}
// Compost Center
getCompostDonations(): Observable<FoodDonationResponse[]> {

  return this.http.get<FoodDonationResponse[]>(
    `${this.api}/compost`
  );

}
compostPickup(
  id: number
): Observable<FoodDonationResponse> {

  return this.http.put<FoodDonationResponse>(
    `${this.api}/${id}/compost-pickup`,
    {}
  );

}
getCompostHistory(): Observable<FoodDonationResponse[]> {

  return this.http.get<FoodDonationResponse[]>(
    `${this.api}/compost-history`
  );

}

}