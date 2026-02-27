// import { DiaChi } from "src/modules/don-vi-hanh-chinh/entities/dia-chi.entity";

export class StringUtil {
    static capitalize(s: string): string {
        if (!s) {
            return "";
        }
        s.trim();
        return `${s.charAt(0).toUpperCase()}${s.slice(1).toLowerCase()}`;
    }

    static capitalizeComponent(s: string): string {
        if (!s) {
            return "";
        }
        return s
            .split(" ")
            .map((component) => this.capitalize(component))
            .join(" ");
    }

    static getNameComponent(
        name: string,
    ): {
        fullname: string;
        firstname?: string;
        lastname?: string;
    } {
        if (!name) {
            return { fullname: "" };
        }
        name.trim();
        try {
            const temp = name.split(" ").map((component) => this.capitalize(component));
            const fullname = temp.join(" ");
            const firstname = temp.splice(-1)[0];
            const lastname = temp.join(" ");
            return { fullname, firstname, lastname };
        } catch (err) {
            return { fullname: name };
        }
    }

    static compareName(name1: string, name2: string): number {
        const c1 = this.getNameComponent(name1);
        const c2 = this.getNameComponent(name2);
        return c1.firstname?.localeCompare(c2.firstname) || c1.lastname?.localeCompare(c2.lastname) || 0;
    }

    static normalizeFileName(filename: string): string {
        return this.removeAccents(filename).replace(
            /!|@|%|\^|\*|\(|\)|\+|\=|\<|\>|\?|\/|,|\:|\;|\'|\"|\&|\#|\[|\]|~|\$|_|`|-|{|}|\||\\/g,
            "",
        );
    }

    static regexMatch(keyword: string): string {
        let str = keyword;
        str = str.replace(/!|@|%|\^|\*|\(|\)|\+|\=|\<|\>|\?|\/|,|\.|\:|\;|\'|\"|\&|\#|\[|\]|~|\$|_|`|-|{|}|\||\\/g, "");
        str = this.removeAccents(str);
        str = str.replace(/a|â|ă/g, "[aàáạảãâầấậẩẫăằắặẳẵ]");
        str = str.replace(/e|ê/g, "[eèéẹẻẽêềếệểễ]");
        str = str.replace(/i/g, "[iìíịỉĩ]");
        str = str.replace(/o|ô|ơ/g, "[oòóọỏõôồốộổỗơờớợởỡ]");
        str = str.replace(/u|ư/g, "[uùúụủũưừứựửữ]");
        str = str.replace(/y/g, "[yỳýỵỷỹ]");
        str = str.replace(/d|đ/g, "[dđ]");
        str = str.trim();
        return str;
    }

    static xoa_dau(str: string) {
        str = str.replace(/\./g, "_");
        str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, "a");
        str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, "e");
        str = str.replace(/ì|í|ị|ỉ|ĩ/g, "i");
        str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, "o");
        str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, "u");
        str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, "y");
        str = str.replace(/đ/g, "d");
        str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, "A");
        str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, "E");
        str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, "I");
        str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, "O");
        str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, "U");
        str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, "Y");
        str = str.replace(/Đ/g, "D");
        str = str.replace(/\s+/g, '_');
        return str.toUpperCase();
    }

    static removeAccents(str: string): string {
        if (!str) {
            return "";
        }
        return str
            .toString()
            .trim()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/đ/g, "d");
    }

    static generateString(length: number): string {
        const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        let result = "";
        const charactersLength = characters.length;
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }

        return result;
    }

    /**
     * Parse a localized number to a float.
     * @param {string} stringNumber - the localized number
     * @param {string} locale - [optional] the locale that the number is represented in. Omit this parameter to use the current locale.
     */
    static parseLocaleNumber(stringNumber: string | number, locale: string, thousandSepa = ".", decimalSepa = ",") {
        const thousandSeparator = Intl.NumberFormat(locale).format(11111).replace(/\p{Number}/gu, "");
        const decimalSeparator = Intl.NumberFormat(locale).format(1.1).replace(/\p{Number}/gu, "");

        return parseFloat(String(stringNumber)
            .replace(new RegExp('\\' + thousandSeparator, 'g'), thousandSepa)
            .replace(new RegExp('\\' + decimalSeparator), decimalSepa)
        );
    }

    static changeExtension(fileName: string, newExtension: string) : string {
        return fileName.substr(0, fileName.lastIndexOf(".")) + "." + newExtension;
    }

    static formatterMoney(val: number) {
        const formatter = new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
            minimumFractionDigits: 0,
        });
        return formatter.format(val);
    }
}
