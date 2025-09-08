const mongoose = require('mongoose');
const Bill=require('../models/bill.js')
const Client=require('../models/client.js')
const Course = require('../models/course.js') // file định nghĩa data mà tôi đã gửi bạn trước đó 
const {multipleMongooseToObject, mongooseToObject}= require('../util/mongoose.js')
const PDFDocument = require('pdfkit');
class BillController {
   
    
    index(req, res,next) {
            Bill.find({})
                .then(bills =>res.render('bill/show',
                    {bills:multipleMongooseToObject(bills)
    
                    }))
                .catch(next)
        }
    create(req,res){
        Promise.all([
            Client.find({}),
            Course.find({trang_thai:"còn hàng"})
        ])
        .then(([clients, courses]) => {
            res.render('bill/createBill', { clients:multipleMongooseToObject(clients),
                                             courses:multipleMongooseToObject (courses)});
        })
        .catch(error => {
            console.error(error);
            res.status(500).send('Lỗi khi tải dữ liệu');
        });
    }
    store(req, res) {
            const formData = req.body;
            
            // Tạo đối tượng course mới dựa trên formData
            const bill = new Bill(formData);
    
            bill.save()
                .then(() => res.redirect('/bill/show'))
                .catch((error) => {
                    // Nên xử lý lỗi hoặc gọi next(error) để middleware xử lý
                    console.error(error);
                    res.status(500).send('lỗi tạo hóa đơn');
                });
        }
    delete(req, res,next) {
            Bill.deleteOne({_id:req.params.id})
                .then(()=>res.redirect('back'))
                .catch(next)
        }

        
    pdf(req, res, next) {
    Bill.findById(req.params.id)
    
        .then(bill => {
            res.render('bill/pdf', { bill:mongooseToObject(bill) });
        })
        .catch(next);
}

}

module.exports = new BillController();