class Audience {
    id: number;
    name: string;
    email: string;
    phone: string;
    constructor(id: number, name: string, email: string, phone: string) {
        this.id = id,
            this.name = name,
            this.email = email,
            this.phone = phone
    }
    getDetails() {
        console.log(` ID: ${this.id} | Ten: ${this.name} | Email: ${this.email} | SDT: ${this.phone}`);
    }
}

class Movie {
    id: number;
    title: string;
    genre: string;
    ticketPrice: number;
    isShowing: boolean;
    constructor(id: number, title: string, genre: string, ticketPrice: number, isShowing: boolean) {
        this.id = id,
            this.title = title,
            this.genre=genre,
            this.ticketPrice = ticketPrice,
            this.isShowing = isShowing
    }
    startShow() {
        return this.isShowing = true;
    }
    stopShow() {
        return this.isShowing = false;
    }
    calculateTicketCost(quantity: number): number {
        return 0;
    }
    getSpecialOffers(): string {
        return "";
    }
    getMovieInfo(): string {
        return "";
    }
}

class ActionMovie extends Movie {
    getSpecialOffers(): string {
        return `Miễn phí bắp rang, Tặng poster`;
    }
    getMovieInfo(): string {
        return `Phim hành động gay cấn, kỹ xảo hoành tráng`;
    }
}
class ComedyMovie extends Movie {
    getSpecialOffers(): string {
        return `Giảm 10% cho nhóm trên 4 người`;
    }
    getMovieInfo(): string {
        return `Phim hài nhẹ nhàng, vui nhộn`;
    }
}
class AnimationMovie extends Movie {
    getSpecialOffers(): string {
        return `Giảm giá cho trẻ em dưới 12 tuổi`;
    }
    getMovieInfo(): string {
        return `Phim hoạt hình với hình ảnh sống động`;
    }
}

class TicketBooking {
    bookingId: number;
    audience: Audience;
    movie: Movie;
    quantity: number;
    totalPrice: number;
    constructor(bookingId: number, audience: Audience, movie: Movie, quantity: number, totalPrice: number) {
        this.bookingId = bookingId,
            this.audience = audience,
            this.movie = movie,
            this.quantity = quantity,
            this.totalPrice = totalPrice
    }
    getDetails() {
        console.log(`ID: ${this.bookingId} Khach hang: ${this.audience.name} Phim: ${this.movie.title} So luong ve: ${this.quantity} Gia ve: ${this.totalPrice}`);
    }
}

class Cinema {
    movies: Movie[];
    audiences: Audience[];
    bookings: TicketBooking[];
    constructor() {
        this.movies = [],
            this.audiences = [],
            this.bookings = []
    }

    addMovie(movie: Movie): void {
        this.movies.push(movie);
    }
    addAudience(id: number, name: string, email: string, phone: string) {
        this.audiences.push(new Audience(id, name, email, phone))
    }
    bookTickets(audienceId: number, movieId: number, quantity: number): TicketBooking | null {
        let audience = null;
        for (let i = 0; i < this.audiences.length; i++) {
            if (this.audiences[i].id === audienceId) {
                audience = this.audiences[i];
                break;
            }
        }
        if (!audience) {
            console.log("khong tim thay khach hang");

            return null;
        }
        let movie = null;
        for (let i = 0; i < this.audiences.length; i++) {
            if (this.audiences[i].id === movieId) {
                movie = this.movies[i];
            }
        }
        if (!movie) {
            console.log("khong tim thay phim");

            return null;
        }
        let total = 0;
        total = quantity * movie.ticketPrice;
        let newbookTicket = new TicketBooking(this.bookings.length + 1,
            audience,
            movie,
            quantity,
            total
        );
        this.bookings.push(newbookTicket);
    }
    cancelMovie(movieId: number) {
        let check = -1;
        for (let i = 0; i < this.movies.length; i++) {
            if (this.movies[i].id === movieId) {
                this.movies[i].isShowing = false;
                check++;
            }
        }
        if (check == -1) {
            console.log("khong tim thay phim");
        }
    }

    listShowingMovies(): void {
        for (let i = 0; i < this.movies.length; i++) {
            if (this.movies[i].isShowing == true) {
                console.log(`ID: ${this.movies[i].id} Ten :${this.movies[i].title} The loai ${this.movies[i].genre} Gia ve: ${this.movies[i].ticketPrice}`);
            }
        }
    }
 listAudienceBookings(audienceId: number):void{
    
   for (let i = 0; i < this.bookings.length; i++) {
       let booking=this.bookings[i];
       for (let j = 0; j < this.bookings.length; j++) {
          if (booking.audience[j]==audienceId) {
            console.log(`${booking.movie}`);
          }
        
       }
        
     }
    
   }
getMovieSpecialOffers(movieId: number): void{
    for (let i = 0; i < this.movies.length; i++) {
        if (this.movies[i].id==movieId) {
            console.log(this.movies[i].getSpecialOffers());      
        }
    }
}
calculateTotalRevenue(): number{
    let sum=0;
    for (let i = 0; i < this.bookings.length; i++) {
        sum+=this.bookings[i].totalPrice; 
    }
    return sum;
}

}
let idMovie = 0;
let idAudience = 0;
let choice: number;
let cinema = new Cinema();
do {
    choice = +prompt(`
======== MENU CHỨC NĂNG ========
1. Thêm khán giả mới.
2. Thêm phim mới
3. Đặt vé
4. Ngừng chiếu phim.
5. Hiển thị danh sách phim đang chiếu
6. Hiển thị các đặt vé của một khán giả
7. Tính và hiển thị tổng doanh thu
8. Đếm số lượng từng thể loại phim
9. Tìm kiếm và hiển thị thông tin bằng mã định danh
10. Hiển thị ưu đãi của một phim
11. Thoát chương trình
===============================`)
    switch (choice) {
        case 1:
            let id = ++idAudience;
            let name = prompt("Nhap ten");
            let email = prompt("nhap email");
            let phone = prompt("nhap so dien thoai");
            cinema.addAudience(id, name, email, phone);
            break;
        case 2:
            cinema.addMovie(new ActionMovie(1, "Dac vu ngam", "hanh dong", 50000, true));
            cinema.addMovie(new ComedyMovie(2, "kho", "hai", 60000, true));
            cinema.addMovie(new AnimationMovie(3, "vua su tu", "hoat hinh", 70000, true));
            break;
        case 3:
            let audienceId = +prompt("nhap id khach hang");
            let movieId = +prompt("nhap id phim");
            let quantity = +prompt("Nhap so luong ve");
            cinema.bookTickets(audienceId, movieId, quantity);
            break;

        case 4:
            let movieId2 = +prompt("nhap id phim muon ngung chieu");
            cinema.cancelMovie(movieId2);
            break;

        case 5:
            cinema.listShowingMovies();
            break;

        case 6:
            let audienceId1=+prompt("nhap id khach hang muon kiem tra");
          cinema.listAudienceBookings(audienceId1);
            break;

        case 7:
      console.log(`Tong doanh thu ${cinema.calculateTotalRevenue()}VND`);
      
            break;

        case 8:

            break;

        case 9:

            break;

        case 10:
            let movieId3=+prompt("nhap id phim muon xe uu dai");
          cinema.getMovieSpecialOffers(movieId3);
            break;

        case 11:
            console.log("Tạm biệt");
            break;

        default:
            console.log("Lựa chọn không hợp lệ!");
            break;
    }
} while (choice != 11);
